/**
 * Block Kit builders for Companion Agent alert messages.
 * Layout (per-message):
 *  1. section: "{title} | Severity: {severity}"  ← very first visible line
 *  2. divider
 *  3. section: RCA intro (if set)
 *  4. section: alert bullet points
 *  5. section: historical correlation (if set)
 *  6. divider
 *  7. section: "Suggested Actions:"
 *  8. section + accessory button (short label, max 5 words) per action
 *
 * Metric card image is uploaded directly to Slack via files.uploadV2 (alerts.js).
 * No "Companion Agent" header block, no "Visit Command Center" button at top.
 */

function buildAlertBlocks(alert, _dashboardBaseUrl) {
  const base = (_dashboardBaseUrl || 'https://command-center.example.com').replace(/\/$/, '');
  const dashboardUrl = base + (alert.dashboard_path || '/dashboard');
  const blocks = [];

  // ── Line 1: title | severity ─────────────────────────────
  blocks.push({
    type: 'section',
    text: {
      type: 'mrkdwn',
      text: `🚨 *${alert.title}* | Severity: *${alert.severity || 'high'}*`,
    },
  });

  blocks.push({ type: 'divider' });

  // ── Root Cause Analysis ───────────────────────────────────
  if (alert.rca_intro) {
    blocks.push({
      type: 'section',
      text: { type: 'mrkdwn', text: `*Root Cause Analysis:*\n${alert.rca_intro}` },
    });
  }

  if (alert.alert_points && alert.alert_points.length) {
    blocks.push({
      type: 'section',
      text: { type: 'mrkdwn', text: alert.alert_points.join('\n') },
    });
  }

  if (alert.rca_summary) {
    blocks.push({
      type: 'section',
      text: { type: 'mrkdwn', text: `*Historical Correlation:* ${alert.rca_summary}` },
    });
  }

  blocks.push({ type: 'divider' });

  // ── Suggested Actions ─────────────────────────────────────
  if (alert.suggested_actions && alert.suggested_actions.length) {
    blocks.push({
      type: 'section',
      text: { type: 'mrkdwn', text: '*Suggested Actions:*' },
    });

    for (const action of alert.suggested_actions) {
      const isVisitDashboard = action.action_id === 'view_dashboard';
      const bodyText = action.description
        ? `*${action.label}:* ${action.description}`
        : `*${action.label}*`;
      const btnText = action.button_label || action.label;

      if (isVisitDashboard) {
        blocks.push({
          type: 'section',
          text: { type: 'mrkdwn', text: bodyText },
          accessory: {
            type: 'button',
            text: { type: 'plain_text', text: btnText, emoji: true },
            url: dashboardUrl,
            action_id: `view_dashboard_${alert.id}`,
          },
        });
      } else {
        blocks.push({
          type: 'section',
          text: { type: 'mrkdwn', text: bodyText },
          accessory: {
            type: 'button',
            text: { type: 'plain_text', text: btnText, emoji: true },
            action_id: `alert_action_${alert.id}_${action.action_id}`,
            value: JSON.stringify({
              alertId: alert.id,
              actionId: action.action_id,
              label: action.label,
              description: action.description || action.label,
            }),
          },
        });
      }
    }
  }

  return blocks;
}

function buildHomeTabBlocks() {
  return [
    {
      type: 'header',
      text: { type: 'plain_text', text: 'Companion Agent', emoji: true },
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: 'Trigger a demo alert to be sent to your DM. Click one of the buttons below.',
      },
    },
    {
      type: 'actions',
      block_id: 'trigger_alert_buttons',
      elements: [
        {
          type: 'button',
          text: { type: 'plain_text', text: 'Trigger Alert 1', emoji: true },
          action_id: 'trigger_alert_1',
          value: 'alert1',
        },
        {
          type: 'button',
          text: { type: 'plain_text', text: 'Trigger Alert 2', emoji: true },
          action_id: 'trigger_alert_2',
          value: 'alert2',
        },
        {
          type: 'button',
          text: { type: 'plain_text', text: 'Trigger Alert 3', emoji: true },
          action_id: 'trigger_alert_3',
          value: 'alert3',
        },
      ],
    },
    {
      type: 'context',
      elements: [
        { type: 'mrkdwn', text: 'Alert 1: Holiday Initiative · Alert 2: ED Agency Spend · Alert 3: SLA Breach Risk' },
      ],
    },
  ];
}

module.exports = {
  buildAlertBlocks,
  buildHomeTabBlocks,
};
