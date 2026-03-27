/**
 * Handles @mention and DM messages: match against sample Q&A, reply with answer + View in Command Center link.
 * If no canned match and GROQ_API_KEY is set, uses Groq to answer any question.
 * When the user asks in an alert thread, we send the full alert as context to Groq.
 */

const { findAnswer } = require('../data/sample-qa');
const { answerWithGroq } = require('../llm/groq');
const { getAlertForThread } = require('../context/threadAlertContext');

const DASHBOARD_BASE_URL = process.env.DASHBOARD_BASE_URL || 'https://command-center.example.com';

function formatAlertContext(alert) {
  const lines = [
    'Current alert (user is asking a follow-up in this alert\'s thread):',
    `Title: ${alert.title}`,
    `Severity: ${alert.severity || 'high'}`,
    `Type: ${alert.type || alert.id}`,
  ];
  if (alert.alert_points && alert.alert_points.length) {
    lines.push('Key points:', ...alert.alert_points);
  }
  if (alert.rca_summary) {
    lines.push('RCA:', alert.rca_summary);
  }
  if (alert.metric_snapshot && typeof alert.metric_snapshot === 'object') {
    const m = alert.metric_snapshot;
    lines.push('Metric snapshot:', [m.name, m.value, m.trend].filter(Boolean).join(' · '));
  }
  if (alert.suggested_actions && alert.suggested_actions.length) {
    lines.push('Suggested actions:', alert.suggested_actions.map((a) => a.label || a.action_id).join('; '));
  }
  return lines.join('\n');
}

function buildQAResponseBlocks(answerText, dashboardPath = '/dashboard') {
  const url = (DASHBOARD_BASE_URL + dashboardPath).replace(/([^:/])\/+/g, '$1/');
  return [
    {
      type: 'section',
      text: { type: 'mrkdwn', text: answerText },
    },
    {
      type: 'actions',
      elements: [
        {
          type: 'button',
          text: { type: 'plain_text', text: 'View in Command Center', emoji: true },
          url,
          action_id: 'qa_view_dashboard',
        },
      ],
    },
  ];
}

async function getThreadContextFromSlack(client, channelId, threadTs) {
  if (!channelId || !threadTs) return null;
  try {
    const result = await client.conversations.history({
      channel: channelId,
      latest: threadTs,
      limit: 1,
      inclusive: true,
    });
    const msg = result.messages?.[0];
    if (!msg) return null;
    const parts = [];
    if (msg.text) parts.push(msg.text);
    if (msg.blocks && Array.isArray(msg.blocks)) {
      for (const b of msg.blocks) {
        if (b.type === 'section' && b.text && b.text.text) parts.push(b.text.text);
        if (b.type === 'context' && b.elements) {
          for (const el of b.elements) {
            if (el.text) parts.push(el.text);
          }
        }
      }
    }
    if (parts.length === 0) return null;
    return 'Content of the message the user is replying to (use this as the alert context):\n' + parts.join('\n');
  } catch (err) {
    console.warn('[Companion Agent] Could not fetch thread parent:', err.message);
    return null;
  }
}

async function handleQuestion(client, userId, channelId, text, threadTs) {
  const normalized = (text || '').replace(/<@[A-Z0-9]+>/gi, '').trim();
  if (!normalized) return;

  let alert = threadTs ? getAlertForThread(channelId, threadTs) : null;
  if (threadTs && !alert) alert = getAlertForThread(userId, threadTs);
  const inAlertThread = Boolean(threadTs);

  if (inAlertThread) {
    console.log('[Companion Agent] Thread reply:', { channelId, threadTs, hasStoredAlert: Boolean(alert) });
  }

  let answer = null;
  if (!inAlertThread) {
    answer = findAnswer(normalized);
  }

  const hasGroq = Boolean(process.env.GROQ_API_KEY);
  if (!answer && hasGroq) {
    let groqContext = 'You help insurance customer service managers with dashboards, metrics, alerts, escalations, and SLA. Keep replies concise.';
    if (inAlertThread) {
      if (alert) {
        groqContext += '\n\n' + formatAlertContext(alert);
        console.log('[Companion Agent] Answering with Groq (with stored alert context):', normalized.slice(0, 60) + (normalized.length > 60 ? '...' : ''));
      } else {
        const parentContext = await getThreadContextFromSlack(client, channelId, threadTs);
        if (parentContext) {
          groqContext += '\n\n' + parentContext;
          console.log('[Companion Agent] Answering with Groq (with parent message context):', normalized.slice(0, 60) + (normalized.length > 60 ? '...' : ''));
        } else {
          groqContext += '\n\nThe user is replying in a thread; answer based on their question.';
          console.log('[Companion Agent] Answering with Groq (thread, no context):', normalized.slice(0, 60) + (normalized.length > 60 ? '...' : ''));
        }
      }
    } else {
      console.log('[Companion Agent] Answering with Groq:', normalized.slice(0, 60) + (normalized.length > 60 ? '...' : ''));
    }
    const groqAnswer = await answerWithGroq(normalized, groqContext);
    if (groqAnswer) answer = groqAnswer;
  }

  const blocks = answer
    ? buildQAResponseBlocks(answer)
    : buildQAResponseBlocks(
        inAlertThread
          ? "I couldn't generate a reply for that. If you're asking about the alert above, ensure GROQ_API_KEY is set in the app's .env and the app was restarted, then try again."
          : "I couldn't find a specific answer for that. You can try: *Summarize the dashboard*, *Why did CSAT drop?*, *Claim volume*, *List open escalations*. For answers to any question, add GROQ_API_KEY to the app's .env (see README)."
      );

  await client.chat.postMessage({
    channel: channelId,
    thread_ts: threadTs || undefined,
    text: answer || 'Companion Agent response',
    blocks,
  });
}

module.exports = {
  handleQuestion,
  buildQAResponseBlocks,
};
