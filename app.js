require('dotenv').config();

const { App } = require('@slack/bolt');
const { buildHomeTabBlocks } = require('./src/blocks/alertBlocks');
const { sendAlertToUser, getRandomAlertId } = require('./src/handlers/alerts');
const { handleAlertAction } = require('./src/handlers/actions');
const { handleQuestion } = require('./src/handlers/mention');
const { startExpressServer } = require('./src/server/express');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true,
});

// ----- App Home: publish Home tab when user opens the app -----
app.event('app_home_opened', async ({ event, client }) => {
  const blocks = buildHomeTabBlocks();
  await client.views.publish({
    user_id: event.user,
    view: {
      type: 'home',
      blocks,
    },
  });
});

// ----- App Home: trigger alert 1, 2, or 3 -> send that alert to user's DM -----
app.action(/^trigger_alert_(1|2|3)$/, async ({ action, body, client, ack }) => {
  await ack();
  const alertId = action.value || `alert${action.action_id.slice(-1)}`;
  const userId = body.user.id;
  await sendAlertToUser(client, userId, alertId);
});

// ----- Slash command: /companion-demo-alert [alert1|alert2|alert3] -----
app.command('/companion-demo-alert', async ({ command, ack, client }) => {
  await ack();
  const text = (command.text || '').trim().toLowerCase();
  const match = text.match(/^(alert[123]|1|2|3)$/) || text === '';
  const alertId = match && match[1]
    ? (match[1].length === 1 ? `alert${match[1]}` : match[1])
    : getRandomAlertId();
  const userId = command.user_id;
  await sendAlertToUser(client, userId, alertId);
});

// ----- Alert message buttons: action taken in thread -----
app.action(/^alert_action_/, async ({ body, client, ack }) => {
  await handleAlertAction(client, body, ack);
});

// ----- View Command Center (link buttons: ack + reply so user sees "action taken") -----
async function replyActionTaken(client, payload, message) {
  const channel = payload.channel?.id;
  const messageTs = payload.message?.ts;
  const threadTs = payload.message?.thread_ts || messageTs;
  if (channel && messageTs) {
    await client.chat.postMessage({
      channel,
      thread_ts: threadTs,
      text: message,
    });
  }
}

app.action('view_dashboard_link', async ({ body, client, ack }) => {
  await ack();
  await replyActionTaken(client, body, 'This action has been taken. Use the link above to open Command Center.');
});
app.action('view_dashboard_metric', async ({ body, client, ack }) => {
  await ack();
  await replyActionTaken(client, body, 'This action has been taken. Use the link above to open Command Center.');
});
app.action(/^view_dashboard_/, async ({ body, client, ack }) => {
  await ack();
  await replyActionTaken(client, body, 'This action has been taken. Use the link above to open Command Center.');
});

// ----- @mention in channel: answer from Q&A or Groq -----
app.event('app_mention', async ({ event, client }) => {
  if (event.bot_id) return;
  const channel = event.channel;
  const user = event.user;
  const text = event.text || '';
  const threadTs = event.thread_ts || event.ts;
  await handleQuestion(client, user, channel, text, threadTs);
});

// ----- DM: answer from Q&A or Groq -----
app.message(async ({ message, event, client }) => {
  if (event.channel_type !== 'im') return;
  if (message.subtype === 'bot_message' || message.bot_id) return;
  const channel = message.channel || event.channel;
  const user = message.user || event.user;
  const text = message.text || '';
  const threadTs = message.thread_ts || event.thread_ts || message.ts || event.ts;
  await handleQuestion(client, user, channel, text, threadTs);
});

// ----- Start -----
(async () => {
  await app.start();
  console.log('Companion Agent is running. Open the app in Slack and use the Home tab to trigger alerts.');
  console.log('Groq LLM:', process.env.GROQ_API_KEY ? 'enabled (thread Q&A + open questions)' : 'not set (add GROQ_API_KEY to .env for LLM answers)');
  console.log('Note: "Reconnecting" / "pong timeout" in the log are normal for Socket Mode and do not affect replies.');

  // Start Express web console on PORT (default 3000)
  startExpressServer();
})();
