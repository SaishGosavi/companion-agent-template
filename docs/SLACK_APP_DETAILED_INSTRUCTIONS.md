# Companion Agent – Slack App: Detailed Setup Instructions

Use this guide to run the **Companion Agent** Slack app on your computer and in your Slack workspace. No coding required; follow the steps in order.

---

## What you need before starting

- **Slack workspace** where you can install apps (e.g. [your workspace](https://app.slack.com/client/E09ARU4FY6P/platform)). You must be able to create an app and install it.
- **Node.js** on your computer (so the app can run). If you don’t have it: go to [nodejs.org](https://nodejs.org), download the **LTS** version, run the installer, then restart your computer. To check: open Terminal (Mac) or Command Prompt (Windows), type `node --version`, press Enter—you should see something like `v20.x.x`.
- **This project folder** on your computer (e.g. `Slack Agent v1` with the `app.js`, `src/`, and `package.json` files).

---

## Part A: Create and configure the Slack app (in the browser)

Do everything in this part at **[api.slack.com/apps](https://api.slack.com/apps)**. Stay logged into the same Slack workspace where you want to use Companion Agent.

### A1. Create the app

1. Open [api.slack.com/apps](https://api.slack.com/apps) in your browser.
2. Click **“Create New App”**.
3. Choose **“From scratch”**.
4. **App Name:** type `Companion Agent`.
5. **Pick a workspace:** choose the workspace where you want to demo (e.g. your org).
6. Click **“Create App”**. You’ll land on the app’s basic info page.

### A2. Turn on Socket Mode and get the first token

1. In the **left sidebar**, click **“Settings”** → **“Socket Mode”**.
2. Find the toggle **“Enable Socket Mode”** and turn it **On**.
3. Under **“App-Level Tokens”**, click **“Generate Token and Scopes”**.
4. **Token Name:** type e.g. `companion-agent-socket`.
5. Under **Scopes**, check **“connections:write”**.
6. Click **“Generate”**.
7. A token starting with **`xapp-`** will appear. **Copy it** and save it in a safe place (e.g. a Notes file). Label it **“SLACK_APP_TOKEN”**. You won’t see the full token again, so don’t skip this.

### A3. Add bot permissions (scopes)

1. In the left sidebar, click **“Features”** → **“OAuth & Permissions”**.
2. Scroll to **“Scopes”** and the subsection **“Bot Token Scopes”**.
3. Click **“Add an OAuth Scope”** and add **each** of these (one at a time):
   - `app_mentions:read`
   - `chat:write`
   - `channels:history`
   - `im:history`
   - `im:read`
   - `im:write`
   - `users:read`
   - `commands`
   - `app_home:write`
4. Don’t change **“User Token Scopes”**. Scroll up and click **“Save”** if the page shows it.

### A4. Subscribe to events

1. In the left sidebar, click **“Features”** → **“Event Subscriptions”**.
2. Turn **“Enable Events”** **On**.
3. Under **“Subscribe to bot events”**, click **“Add Bot User Event”**.
4. Add these two events (one at a time):
   - `app_mention`
   - `message.im`
5. Then add:
   - `app_home_opened`
6. Click **“Save Changes”** at the bottom.

### A5. Create the slash command

1. In the left sidebar, click **“Features”** → **“Slash Commands”**.
2. Click **“Create New Command”**.
3. **Command:** type exactly `/companion-demo-alert` (users will type this in Slack).
4. **Short Description:** e.g. `Send a demo alert from Companion Agent`.
5. **Escape channels, users, and links sent to your app:** leave as default (no need to change).
6. Click **“Save”**.

### A6. Install the app to your workspace and get the second token

1. In the left sidebar, click **“OAuth & Permissions”** again.
2. At the top of the page, click **“Install to Workspace”**.
3. Review the permissions and click **“Allow”**.
4. You’ll see **“Bot User OAuth Token”** (starts with **`xoxb-`**). **Copy this token** and save it somewhere safe. Label it **“SLACK_BOT_TOKEN”**.

You should now have two tokens saved:

- **SLACK_APP_TOKEN** (starts with `xapp-`)
- **SLACK_BOT_TOKEN** (starts with `xoxb-`)

---

## Part B: Put your tokens in the project

1. Open the **project folder** on your computer (the one that contains `app.js`, `package.json`, and the `src` folder).
2. Find the file **`.env.example`** in that folder. If you don’t see it (some systems hide files that start with a dot), use your editor’s “Open file” and go to the project folder and open `.env.example`.
3. **Duplicate** `.env.example` and name the copy **`.env`** (no “.example”). So you should have both `.env.example` and `.env` in the project folder.
4. Open **`.env`** in any text editor (e.g. Notepad, TextEdit, or Cursor).
5. You’ll see lines like:
   ```
   SLACK_BOT_TOKEN=xoxb-your-bot-token-here
   SLACK_APP_TOKEN=xapp-your-app-token-here
   DASHBOARD_BASE_URL=https://command-center.example.com
   ```
6. **Replace** `xoxb-your-bot-token-here` with your **SLACK_BOT_TOKEN** (the one that starts with `xoxb-`). Don’t add extra spaces or quotes.
7. **Replace** `xapp-your-app-token-here` with your **SLACK_APP_TOKEN** (the one that starts with `xapp-`).
8. You can leave **DASHBOARD_BASE_URL** as is for the demo, or set it to your real Command Center URL. This is the link used for “Visit Command Center” in alerts.
9. **Save** the `.env` file and close it.
10. **Important:** Don’t share `.env` or commit it to Git—it contains secrets.

---

## Part C: Install dependencies and run the app

1. **Open Terminal** (Mac: open Spotlight, type “Terminal”, press Enter; Windows: search “Command Prompt” or “Terminal”).
2. **Go to the project folder** in Terminal. Type the command below and press Enter. Change the path if your folder is somewhere else.
   - **Mac/Linux:**
     ```bash
     cd "/Users/saish.gosavi/Downloads/Cursor /Slack Agent v1"
     ```
   - **Windows (example):**
     ```bash
     cd "C:\Users\YourName\Downloads\Slack Agent v1"
     ```
3. **Install dependencies** (only needed the first time). Run:
   ```bash
   npm install
   ```
   Wait until it finishes. It’s fine if you see some “deprecated” warnings; the app will still run.
4. **Start the app.** Run:
   ```bash
   node app.js
   ```
   You should see a message like: **“Companion Agent is running. Open the app in Slack and use the Home tab to trigger alerts.”**
5. **Leave this Terminal window open** while you use Slack. Closing it will stop the app. To stop the app later, press **Ctrl+C** in that window.

---

## Part D: Use the app in Slack

1. Open **Slack** (browser or desktop app) and go to your workspace.
2. In the **left sidebar**, under **Apps** or **Direct messages**, find **Companion Agent**. Click it to open the app.
3. You’ll see the **Home** tab with three buttons: **Trigger Alert 1**, **Trigger Alert 2**, **Trigger Alert 3**.
4. **Trigger an alert:** Click **Trigger Alert 1** (or 2 or 3). Within a few seconds you should get a **direct message** from Companion Agent with that alert: numbered points, RCA, metric snapshot, and suggested action buttons.
5. **Use the alert buttons:** In that DM, click one of the suggested actions (e.g. “Trigger incentive campaign” or “Visit Command Center”). The app will reply in the thread with something like “Action taken: … (Demo).”
6. **Slash command:** In any channel or in the DM with the app, type `/companion-demo-alert` and press Enter. You’ll get a random alert in your DM. You can also try `/companion-demo-alert alert1`, `alert2`, or `alert3` to get a specific alert.
7. **Q&A:** In a **channel** where the app is added, type `@Companion Agent summarize the dashboard` and send. The app should reply with a short summary and a link. You can also send the same kind of question in a **DM** to Companion Agent (e.g. “Why did CSAT drop?”, “What’s the claim volume?”).

---

## If something doesn’t work

- **“Sending messages to this app has been turned off” (can’t type in DM):** This is a Slack app setting. Go to [api.slack.com/apps](https://api.slack.com/apps) → select your app (e.g. **Command Center App v0** or **Companion Agent**) → in the left sidebar click **“App Home”** (under **Features**). Under **“Messages”** or **“Messages tab”**, turn **on** the option **“Allow users to send Slash commands and messages from the messages tab”** (or similar). Save. Then open the app again in Slack and try sending a message in the DM; the message box should appear.
- **No DM after clicking Trigger Alert 1/2/3:** Make sure the Terminal window is still open and shows “Companion Agent is running.” Check that `.env` has the correct **SLACK_BOT_TOKEN** and **SLACK_APP_TOKEN** (no extra spaces, no quotes around the tokens).
- **Home tab is empty or doesn’t show buttons:** In [api.slack.com/apps](https://api.slack.com/apps) → your app → **OAuth & Permissions**, confirm you added the **`app_home:write`** scope. Under **Event Subscriptions**, confirm **`app_home_opened`** is in “Subscribe to bot events.” Then reinstall the app to the workspace (OAuth & Permissions → Install to Workspace) and restart `node app.js`.
- **@mention in channel doesn’t reply:** Add the app to the channel: open the channel → click the channel name at the top → **Integrations** → **Apps** → **Add apps** → add **Companion Agent**.
- **“Socket Mode” or connection errors in Terminal:** Confirm Socket Mode is enabled in the Slack app and that **SLACK_APP_TOKEN** (the `xapp-` token) is correct in `.env`.

---

## Quick reference: what to do when

| When you want to…                    | What to do |
|-------------------------------------|------------|
| Trigger a specific alert            | Open Companion Agent → Home tab → click **Trigger Alert 1**, **2**, or **3**. Or type `/companion-demo-alert alert1` (or `alert2` / `alert3`) in Slack. |
| Get a random alert                  | Type `/companion-demo-alert` in any channel or in the app DM. |
| Take action on an alert             | In the alert DM, click one of the suggested action buttons; the app replies in the thread. |
| Open Command Center from an alert   | Click **“Visit Command Center”** or **“View in Command Center”** in the alert message. |
| Ask a question                      | In a channel: `@Companion Agent` followed by your question (e.g. “summarize the dashboard”). Or send the same question in a DM to Companion Agent. |
| Run the app                         | In Terminal, from the project folder: `node app.js`. Keep the window open. |
| Stop the app                        | In the Terminal window where it’s running, press **Ctrl+C**. |

---

## Optional: Add real AI (Groq) for RCA and answers

If you want the app to generate RCA and answers with an LLM (free tier):

1. Go to [console.groq.com](https://console.groq.com) and sign up (free, no credit card).
2. Create an **API key** and copy it.
3. Open the project’s **`.env`** file and add a new line: `GROQ_API_KEY=your-api-key-here` (replace with your key). Save.
4. In Terminal, stop the app (**Ctrl+C**), then run `npm install groq-sdk`, then run `node app.js` again. The app will use Groq when the key is set and fall back to canned data if Groq isn’t available.

---

You’re done. For a short overview and file structure, see the main [README](../README.md).
