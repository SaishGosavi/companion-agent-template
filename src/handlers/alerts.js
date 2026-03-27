/**
 * Sends a specific alert as a DM to a user (App Home buttons, slash command, and Express web console).
 * After posting the alert blocks message, uploads the metric card PNG directly to Slack
 * via files.uploadV2 — no public URL or ngrok required.
 */

const path = require('path');
const fs = require('fs');

const { getAlert, getAlertIds } = require('../data/sample-alerts');
const { buildAlertBlocks } = require('../blocks/alertBlocks');
const { setAlertForThread } = require('../context/threadAlertContext');

const DASHBOARD_BASE_URL = process.env.DASHBOARD_BASE_URL || 'https://command-center.example.com';
const PROJECT_ROOT = path.join(__dirname, '..', '..');

async function uploadMetricImage(client, channelId, alert) {
  if (!alert.metric_image || alert.metric_image.type !== 'static') return;

  const imagePath = path.join(PROJECT_ROOT, alert.metric_image.file);
  if (!fs.existsSync(imagePath)) {
    console.warn('[Companion Agent] Metric image file not found:', imagePath);
    return;
  }

  const metricName = alert.metric_snapshot?.name || 'Metric Card';
  const metricValue = alert.metric_snapshot?.value || '';
  const metricTrend = alert.metric_snapshot?.trend || '';
  const caption = [metricName, metricValue, metricTrend].filter(Boolean).join(' · ');

  try {
    const fileBuffer = fs.readFileSync(imagePath);
    await client.files.uploadV2({
      channel_id: channelId,
      file: fileBuffer,
      filename: `${alert.id}-metric.png`,
      title: metricName,
      initial_comment: `📊 *${caption}*`,
    });
    console.log('[Companion Agent] Metric image uploaded for:', alert.id);
  } catch (err) {
    console.error('[Companion Agent] Metric image upload failed:', err.message);
    // Try legacy fallback
    try {
      await client.files.upload({
        channels: channelId,
        file: fs.readFileSync(imagePath),
        filename: `${alert.id}-metric.png`,
        filetype: 'png',
        title: metricName,
        initial_comment: `📊 *${caption}*`,
      });
      console.log('[Companion Agent] Metric image uploaded via legacy files.upload for:', alert.id);
    } catch (err2) {
      console.error('[Companion Agent] Legacy upload also failed:', err2.message);
    }
  }
}

async function sendAlertToUser(client, userId, alertId) {
  const alert = getAlert(alertId);
  if (!alert) {
    return { ok: false, error: `Unknown alert: ${alertId}` };
  }

  // Resolve canonical DM channel ID
  let channelId = null;
  try {
    const open = await client.conversations.open({ users: userId });
    channelId = open.channel?.id;
  } catch (err) {
    console.warn('[Companion Agent] conversations.open failed, falling back to userId:', err.message);
  }

  const target = channelId || userId;
  const blocks = buildAlertBlocks(alert, DASHBOARD_BASE_URL);

  const result = await client.chat.postMessage({
    channel: target,
    text: `🚨 ${alert.title} | Severity: ${alert.severity}`,
    blocks,
  });

  if (result.ok && result.channel && result.ts) {
    setAlertForThread(result.channel, result.ts, alert);
    setAlertForThread(userId, result.ts, alert);
    console.log('[Companion Agent] Alert posted:', result.channel, result.ts, alert.title);
  }

  // Upload metric card image directly to Slack (no ngrok needed)
  await uploadMetricImage(client, target, alert);

  return { ok: true, ts: result.ts, channel: result.channel };
}

function getRandomAlertId() {
  const ids = getAlertIds();
  return ids[Math.floor(Math.random() * ids.length)];
}

module.exports = {
  sendAlertToUser,
  getRandomAlertId,
  DASHBOARD_BASE_URL,
};
