/**
 * Handles button actions from alert messages.
 * Posts an Agentforce-style thread reply specific to each action.
 */

// Specific Agentforce replies per action_id
const AGENTFORCE_REPLIES = {
  // Alert 1: Holiday Running Initiative
  shift_influencer_calendar:
    '🤖 *Agentforce:* Influencer calendar shift *+5 business days* has been staged; peak-week slots are now prioritized for asset go-live. _Demo — no marketing tools updated._',
  reallocate_paid_social:
    '🤖 *Agentforce:* *$175K* reallocation from email to paid social has been logged (*$55K / $45K / $75K* across three campaigns). _Demo — no finance systems updated._',
  reassign_regional_campaign:
    '🤖 *Agentforce:* One regional campaign has been flagged for *EU performance marketing* reassignment; capacity confirmed available. _Demo — no workload tools updated._',

  // Alert 2: ED Agency Spend
  trigger_incentive_campaign:
    '🤖 *Agentforce:* Incentive campaign staged — float pool notified for *March 15–20* at *1.2×* base rate; modeled *~$25K* in agency premium avoidance. _Demo — no scheduling systems updated._',
  initiate_agency_contracts:
    '🤖 *Agentforce:* *10* agency nurses flagged for *standard-rate* contracts (vs crisis rates); procurement workflow queued for approval. _Demo — no vendor systems updated._',

  // Alert 3: SLA Breach Risk
  approve_exception:
    '🤖 *Agentforce:* SLA extension approved for the 12 at-risk tickets; exception batch queued for manager sign-off. _Demo — no ticket system updated._',
  escalate:
    '🤖 *Agentforce:* Queue escalated to on-call manager; reallocation brief and agent availability report generated. _Demo — no workload tools updated._',

  // Fallback label map (used when no specific reply is defined)
  view_dashboard: 'Visit Command Center',
};

function getAgentforceReply(actionId) {
  return AGENTFORCE_REPLIES[actionId] || null;
}

async function handleAlertAction(client, body, ack) {
  await ack();

  // body.actions[0] holds the clicked button's action_id and value
  const action = body.actions?.[0] || {};
  const actionId = action.action_id || '';
  const value = action.value
    ? (() => {
        try {
          return JSON.parse(action.value);
        } catch (_) {
          return {};
        }
      })()
    : {};

  const rawActionId = value.actionId || actionId.replace(/^alert_action_[^_]+_/, '');
  const label = value.label || rawActionId.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const channel = body.channel?.id;
  const messageTs = body.message?.ts;
  const threadTs = body.message?.thread_ts || messageTs;

  const text = `This action is triggered: *${label}*`;

  if (channel && messageTs) {
    await client.chat.postMessage({
      channel,
      thread_ts: threadTs,
      text,
      blocks: [
        {
          type: 'section',
          text: { type: 'mrkdwn', text },
        },
      ],
    });
  }
}

module.exports = {
  handleAlertAction,
  getAgentforceReply,
};
