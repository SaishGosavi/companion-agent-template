# Companion Agent – Slack App

Demo Slack app for insurance customer service managers: proactive alerts with RCA, suggested actions, metric card images, and Q&A via @mention or DM.

## Two ways to get these outcomes

You can achieve the same Companion Agent behavior in two ways:

| Path | When to use |
|------|-------------|
| **Slack Agent (Agentforce)** | You have or can get a **Salesforce org with Agentforce** and a **paid Slack org**. Proactive alerts use a Monitor Agent + `send_dm`; Q&A and security use CRM. |
| **Custom Slack app** (this repo) | You want a **standalone demo** with **no Salesforce**. Alerts are triggered from the app Home tab, slash command, or the **web console**; data is simulated. |

- **Try Slack Agent first** if you use Salesforce/Agentforce and want real CRM permissions. Step-by-step: [docs/SLACK_AGENT_PATH.md](docs/SLACK_AGENT_PATH.md). **Detailed non-developer setup:** [docs/SETUP_AGENTFORCE_IN_SLACK.md](docs/SETUP_AGENTFORCE_IN_SLACK.md).
- **Use this custom app** if you don't have Salesforce or want a quick demo without any CRM setup. **Detailed step-by-step (non-developer):** [docs/SLACK_APP_DETAILED_INSTRUCTIONS.md](docs/SLACK_APP_DETAILED_INSTRUCTIONS.md). Short version below.

---

## Features (custom app)

- **Alert Console** (`http://localhost:3000`): Web page listing all three alerts. Click any alert to see full details (RCA, metric card, suggested actions), then click **Test on Slack** to send the alert as a DM.
- **Proactive alerts**: Trigger Alert 1, 2, or 3 from the app **Home** tab (or `/companion-demo-alert`) and receive a DM with:
  - Root cause analysis (RCA intro + numbered points + historical correlation)
  - Metric card image (Tableau-style chart; requires `PUBLIC_BASE_URL`)
  - Suggested actions as **"Continue with Agentforce"** buttons
- **Actions**: Click a suggested action → the app replies in the thread with a specific Agentforce-style confirmation (demo).
- **Q&A**: @mention the bot in a channel or message it in a DM to get answers and a Command Center link. Groq-powered replies for open-ended questions when `GROQ_API_KEY` is set.
- **Quick links**: Every alert and answer includes a "Visit Command Center" link.

### The three alerts

| # | Title | Theme |
|---|-------|-------|
| 1 | Holiday Running Initiative off-track: 9% behind acquisition goal | Marketing / acquisition |
| 2 | Deviation in Projected Agency Spend — ED, Week of March 15 | Healthcare / ED staffing |
| 3 | SLA Breach Risk Alert | Customer service / ticket queue |

## Prerequisites

- Node.js 18+
- A Slack workspace and app (see below)

## Setup

### 1. Create the Slack app

1. Go to [api.slack.com/apps](https://api.slack.com/apps) → **Create New App** → **From scratch**.
2. **App name**: `Companion Agent`. Choose your workspace → **Create App**.
3. **Socket Mode**: **Settings** → **Socket Mode** → Enable. Create an **App-Level Token** with `connections:write`. Copy the token (starts with `xapp-`) → **SLACK_APP_TOKEN**.
4. **Bot scopes**: **OAuth & Permissions** → **Bot Token Scopes** → Add:  
   `app_mentions:read`, `chat:write`, `channels:history`, `im:history`, `im:read`, `im:write`, `users:read`, `commands`, **`app_home:write`**.
5. **Events**: **Event Subscriptions** → Enable → **Subscribe to bot events** → Add:  
   `app_mention`, `message.im`, **`app_home_opened`**.
6. **App Home** → Enable **Allow users to send Slash commands and messages from the messages tab**.
7. **Slash command**: **Slash Commands** → **Create New Command** → Command: `/companion-demo-alert` → **Save**.
8. **Install**: **OAuth & Permissions** → **Install to Workspace** → **Allow**. Copy the **Bot User OAuth Token** (starts with `xoxb-`) → **SLACK_BOT_TOKEN**.

### 2. Project env

```bash
cp .env.example .env
```

Edit `.env` and set:

- `SLACK_BOT_TOKEN` = Bot User OAuth Token (xoxb-…)
- `SLACK_APP_TOKEN` = App-Level Token (xapp-…)
- `DASHBOARD_BASE_URL` = base URL for "Visit Command Center"
- `PORT` = web console port (default `3000`)
- `SLACK_DEMO_USER_ID` = your Slack member ID (find it: click your profile → … → Copy member ID). Used by the web console's **Test on Slack** button.
- `PUBLIC_BASE_URL` = *(optional)* public HTTPS URL of this server so Slack can embed metric card images. See **Metric card images** below.

### 3. Install and run

```bash
npm install
node app.js
```

You should see:
```
Companion Agent is running. Open the app in Slack and use the Home tab to trigger alerts.
Alert Console running at http://localhost:3000
```

## How to use (demo)

### Web console
1. Open `http://localhost:3000` in your browser.
2. Three alert cards are shown. Click any card to open the detail view.
3. Review the RCA, metric context, and suggested actions.
4. Click **Test on Slack** → the alert is sent to the Slack user in `SLACK_DEMO_USER_ID`.

### Slack
1. Open **Companion Agent** from the Slack sidebar.
2. On the **Home** tab, click **Trigger Alert 1**, **2**, or **3** → alert arrives in your DM.
3. Click a **Continue with Agentforce** button → Agentforce-style reply in thread (demo).
4. Use "Visit Command Center" to open the dashboard link.
5. In a DM with the app: ask anything — e.g. "Which action should I take first?" in an alert thread → Groq answers with alert context.

You can also run `/companion-demo-alert` (random) or `/companion-demo-alert alert1` (`alert2`, `alert3`) to trigger a specific alert.

## Metric card images (Tableau-style charts in Slack)

Slack requires a **publicly accessible** image URL to embed images in messages.

**For local development with ngrok:**

1. Install ngrok: [ngrok.com/download](https://ngrok.com/download).
2. Start your app: `node app.js`
3. In a second terminal: `ngrok http 3000`
4. Copy the ngrok HTTPS URL (e.g. `https://xxxx.ngrok-free.app`).
5. Add to `.env`: `PUBLIC_BASE_URL=https://xxxx.ngrok-free.app`
6. Restart `node app.js` and trigger an alert — the metric card image now appears in Slack.

If `PUBLIC_BASE_URL` is not set, alerts are sent without the image block (a text metric snapshot is shown instead).

## Optional: Groq for RCA and Q&A

1. Sign up at [console.groq.com](https://console.groq.com) and create an API key.
2. Add to `.env`: `GROQ_API_KEY=your-groq-api-key`.
3. Restart the app.

## File structure

- `app.js` – Bolt app + starts Express web console.
- `public/index.html` – Alert Console web UI.
- `assets/metric-cards/` – Bundled metric card PNGs (alert1, alert2).
- `src/data/sample-alerts.js` – alert1, alert2, alert3 definitions.
- `src/data/sample-qa.js` – Q&A pairs for @mention/DM.
- `src/blocks/alertBlocks.js` – Block Kit for alert messages and Home tab.
- `src/handlers/alerts.js` – Send alert to user DM.
- `src/handlers/actions.js` – Handle alert action buttons with Agentforce replies.
- `src/handlers/mention.js` – Handle @mention and DM questions.
- `src/server/express.js` – Express web console server.
- `src/llm/groq.js` – Optional Groq RCA and chat.

## Security (demo)

This app does not connect to a real CRM or Agentforce instance. Actions post demo replies in Slack threads only. In production, you would enforce CRM permissions before showing data or enabling actions.


## Two ways to get these outcomes

You can achieve the same Companion Agent behavior in two ways:

| Path | When to use |
|------|-------------|
| **Slack Agent (Agentforce)** | You have or can get a **Salesforce org with Agentforce** and a **paid Slack org**. Proactive alerts use a Monitor Agent + `send_dm`; Q&A and security use CRM. |
| **Custom Slack app** (this repo) | You want a **standalone demo** with **no Salesforce**. Alerts are triggered from the app Home tab or slash command; data is simulated. |

- **Try Slack Agent first** if you use Salesforce/Agentforce and want real CRM permissions. Step-by-step: [docs/SLACK_AGENT_PATH.md](docs/SLACK_AGENT_PATH.md). **Detailed non-developer setup:** [docs/SETUP_AGENTFORCE_IN_SLACK.md](docs/SETUP_AGENTFORCE_IN_SLACK.md).
- **Use this custom app** if you don’t have Salesforce or want a quick demo without any CRM setup. **Detailed step-by-step (non-developer):** [docs/SLACK_APP_DETAILED_INSTRUCTIONS.md](docs/SLACK_APP_DETAILED_INSTRUCTIONS.md). Short version below.

---

## Features (custom app)

- **Proactive alerts**: Trigger Alert 1, 2, or 3 from the app **Home** tab (or `/companion-demo-alert`) and receive a DM with:
  - Numbered alert points
  - Historical correlation (RCA)
  - Metric snapshot and “Visit Command Center” link
  - Suggested action buttons
- **Actions**: Click a suggested action → the app replies in the thread with “Action taken: … (Demo).”
- **Q&A**: @mention the bot in a channel or message it in a DM (e.g. “summarize the dashboard”, “why did CSAT drop?”) to get canned answers and a Command Center link.
- **Quick links**: Every alert and answer includes a “View in Command Center” / “Visit Command Center” link (configurable base URL).

## Prerequisites

- Node.js 18+
- A Slack workspace and app (see below)

## Setup

### 1. Create the Slack app

1. Go to [api.slack.com/apps](https://api.slack.com/apps) → **Create New App** → **From scratch**.
2. **App name**: `Companion Agent`. Choose your workspace → **Create App**.
3. **Socket Mode**: **Settings** → **Socket Mode** → Enable. Create an **App-Level Token** with `connections:write`. Copy the token (starts with `xapp-`) → **SLACK_APP_TOKEN**.
4. **Bot scopes**: **OAuth & Permissions** → **Bot Token Scopes** → Add:  
   `app_mentions:read`, `chat:write`, `channels:history`, `im:history`, `im:read`, `im:write`, `users:read`, `commands`, **`app_home:write`**.
5. **Events**: **Event Subscriptions** → Enable → **Subscribe to bot events** → Add:  
   `app_mention`, `message.im`, **`app_home_opened`**.
6. **Slash command**: **Slash Commands** → **Create New Command** → Command: `/companion-demo-alert`, Short description: e.g. “Send a demo alert” → **Save**.
7. **Install**: **OAuth & Permissions** → **Install to Workspace** → **Allow**. Copy the **Bot User OAuth Token** (starts with `xoxb-`) → **SLACK_BOT_TOKEN**.

### 2. Project env

```bash
cp .env.example .env
```

Edit `.env` and set:

- `SLACK_BOT_TOKEN` = Bot User OAuth Token (xoxb-…)
- `SLACK_APP_TOKEN` = App-Level Token (xapp-…)
- `DASHBOARD_BASE_URL` = base URL for “Visit Command Center” (e.g. `https://command-center.example.com`)

### 3. Install and run

```bash
npm install
node app.js
```

You should see: `Companion Agent is running. Open the app in Slack and use the Home tab to trigger alerts.`

## How to use (demo)

1. In Slack, open **Companion Agent** from the sidebar.
2. On the **Home** tab, click **Trigger Alert 1**, **Trigger Alert 2**, or **Trigger Alert 3** → that alert is sent to your DM.
3. In the DM, use the suggested action buttons; the app replies in the thread with “Action taken: … (Demo).”
4. Use “Visit Command Center” / “View in Command Center” to open the dashboard link.
5. In a channel, @mention **Companion Agent** with questions like “summarize the dashboard” or “why did CSAT drop?” — or ask the same in a DM.

You can also run `/companion-demo-alert` (random alert) or `/companion-demo-alert alert1` (or `alert2`, `alert3`) to receive that alert in your DM.

## Optional: Groq for RCA and Q&A

To use real LLM-generated RCA and answers:

1. Sign up at [console.groq.com](https://console.groq.com) and create an API key.
2. Add to `.env`: `GROQ_API_KEY=your-groq-api-key`.
3. Install optional dependency: `npm install groq-sdk`.
4. Restart the app. The app will use Groq when the key is set; it falls back to canned data on error or missing key.

## File structure

- `app.js` – Bolt app, Socket Mode, Home tab, slash command, actions, @mention, DM handler.
- `src/data/sample-alerts.js` – alert1, alert2, alert3 definitions.
- `src/data/sample-qa.js` – Q&A pairs for @mention/DM.
- `src/blocks/alertBlocks.js` – Block Kit for alert messages and Home tab.
- `src/handlers/alerts.js` – Send alert to user DM.
- `src/handlers/actions.js` – Handle alert action buttons.
- `src/handlers/mention.js` – Handle @mention and DM questions.
- `src/llm/groq.js` – Optional Groq RCA and chat.

## Security (demo)

This app does not connect to a real CRM. Actions only post “Action taken … (Demo)” in Slack. In production, you would enforce CRM permissions before showing data or enabling actions.
