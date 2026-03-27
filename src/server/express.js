/**
 * Express web console for Companion Agent.
 * Routes:
 *   GET  /            → serves public/index.html
 *   GET  /api/alerts  → JSON list of all alerts
 *   GET  /api/alerts/:id → full alert detail
 *   POST /api/test-slack { alertId } → sends alert DM + metric image to SLACK_DEMO_USER_ID
 *   GET  /public/metric/:alertId.png → serves static metric-card PNGs (for reference/download)
 */

const express = require('express');
const path = require('path');
const fs = require('fs');
const { WebClient } = require('@slack/web-api');

const { getAlertSummaries, getAlert } = require('../data/sample-alerts');
const { sendAlertToUser } = require('../handlers/alerts');

const PROJECT_ROOT = path.join(__dirname, '..', '..');

function createExpressApp() {
  const expressApp = express();
  expressApp.use(express.json());

  // Serve static web console files
  expressApp.use(express.static(path.join(PROJECT_ROOT, 'public')));

  // GET /api/alerts — list of all alerts for the UI
  expressApp.get('/api/alerts', (_req, res) => {
    res.json(getAlertSummaries());
  });

  // GET /api/alerts/:id — full alert detail
  expressApp.get('/api/alerts/:id', (req, res) => {
    const alert = getAlert(req.params.id);
    if (!alert) return res.status(404).json({ error: 'Alert not found' });
    res.json(alert);
  });

  // POST /api/test-slack — trigger alert DM + image to SLACK_DEMO_USER_ID
  expressApp.post('/api/test-slack', async (req, res) => {
    const { alertId } = req.body || {};
    const userId = process.env.SLACK_DEMO_USER_ID;

    if (!alertId) return res.status(400).json({ error: 'alertId is required' });
    if (!userId) return res.status(500).json({ error: 'SLACK_DEMO_USER_ID is not set in .env' });
    if (!process.env.SLACK_BOT_TOKEN) return res.status(500).json({ error: 'SLACK_BOT_TOKEN is not set' });

    const alert = getAlert(alertId);
    if (!alert) return res.status(404).json({ error: `Unknown alertId: ${alertId}` });

    try {
      const webClient = new WebClient(process.env.SLACK_BOT_TOKEN);
      // Reuse the same sendAlertToUser logic (alert blocks + image upload)
      const result = await sendAlertToUser(webClient, userId, alertId);

      if (!result.ok) {
        return res.status(500).json({ error: result.error || 'Failed to send alert' });
      }

      console.log('[Express] Sent alert via sendAlertToUser:', alertId, '→', result.channel);
      res.json({ ok: true, message: `Alert "${alert.title}" sent to Slack.` });
    } catch (err) {
      console.error('[Express] Failed to send alert to Slack:', err.message);
      res.status(500).json({ error: err.message });
    }
  });

  // GET /public/metric/:alertId.png — serve static metric card PNGs for download/reference
  expressApp.get('/public/metric/:alertId.png', (req, res) => {
    const { alertId } = req.params;
    const alert = getAlert(alertId);

    if (!alert || !alert.metric_image) {
      return res.status(404).send('No metric image for this alert');
    }

    if (alert.metric_image.type === 'static') {
      const filePath = path.join(PROJECT_ROOT, alert.metric_image.file);
      if (!fs.existsSync(filePath)) {
        return res.status(404).send('Metric image file not found');
      }
      res.setHeader('Content-Type', 'image/png');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return fs.createReadStream(filePath).pipe(res);
    }

    res.status(404).send('Metric image type not supported');
  });

  return expressApp;
}

function startExpressServer() {
  const port = parseInt(process.env.PORT || '3000', 10);
  const expressApp = createExpressApp();
  expressApp.listen(port, () => {
    console.log(`Alert Console running at http://localhost:${port}`);
  });
}

module.exports = { createExpressApp, startExpressServer };
