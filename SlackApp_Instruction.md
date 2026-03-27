# Slack App Instructions (Cursor Users)

This guide is written for people who are using **Cursor** and want to build a Slack app like this one.

It is simple, step-by-step, and PDF-friendly.

---

## What You Will Build

You will build a Slack app that can:

- send demo alerts in DM
- show action buttons in alerts
- answer questions in DM or with `@mention`
- provide a simple web console at `http://localhost:3000`

---

## Before You Start

Make sure you have:

- Cursor installed
- Node.js 18+ installed
- Slack workspace access (app install permission)

Check Node:

```bash
node --version
```

---

## Step 1: Open Project in Cursor

1. Open Cursor
2. Click **File -> Open Folder**
3. Select your project folder (`Slack Agent v1`)

---

## Step 2: Create Slack App

Go to [https://api.slack.com/apps](https://api.slack.com/apps)

1. Click **Create New App**
2. Choose **From scratch**
3. App name: `Companion Agent`
4. Select your Slack workspace

### Enable Socket Mode

1. Open **Settings -> Socket Mode**
2. Turn **Enable Socket Mode** ON
3. Generate App Token with scope: `connections:write`
4. Copy token (`xapp-...`) -> this is `SLACK_APP_TOKEN`

### Add Bot Scopes

Open **OAuth & Permissions -> Bot Token Scopes** and add:

- `app_mentions:read`
- `chat:write`
- `channels:history`
- `im:history`
- `im:read`
- `im:write`
- `users:read`
- `commands`
- `app_home:write`
- `files:write`

### Add Event Subscriptions

Open **Event Subscriptions** and enable events.
Add bot events:

- `app_mention`
- `message.im`
- `app_home_opened`

### Add Slash Command

Open **Slash Commands** and add:

- command: `/companion-demo-alert`
- short description: `Send demo alert`

### Install App

Open **OAuth & Permissions**, click **Install to Workspace**.

Copy Bot token (`xoxb-...`) -> this is `SLACK_BOT_TOKEN`.

---

## Step 3: Configure `.env` in Cursor

1. In Cursor, duplicate `.env.example` and rename copy to `.env`
2. Fill values in `.env`:

```env
SLACK_BOT_TOKEN=xoxb-...
SLACK_APP_TOKEN=xapp-...
DASHBOARD_BASE_URL=https://command-center.example.com
PORT=3000
SLACK_DEMO_USER_ID=U0123456789
PUBLIC_BASE_URL=
```

3. Get `SLACK_DEMO_USER_ID` from Slack profile -> **Copy member ID**
4. Save file

Do not share `.env`.

---

## Step 4: Run App from Cursor Terminal

Open Cursor terminal and run:

```bash
npm install
node app.js
```

You should see messages that app is running and web console is available.

Keep terminal open.

---

## Step 5: Test in Slack

1. Open app **Companion Agent** in Slack
2. Open **Home** tab
3. Click **Trigger Alert 1/2/3**
4. You should receive DM alert
5. Click alert action buttons
6. Try command:

```text
/companion-demo-alert
```

7. Try question in DM or in channel:

```text
@Companion Agent summarize dashboard
```

---

## Step 6: Test Web Console

Open:

```text
http://localhost:3000
```

Click any alert card and click **Test on Slack**.

---

## Optional: Enable AI (Groq)

1. Create API key at [https://console.groq.com](https://console.groq.com)
2. Add to `.env`:

```env
GROQ_API_KEY=your_key_here
```

3. Restart app:

```bash
node app.js
```

---

## Troubleshooting (Quick)

- No DM alert: check tokens in `.env`, reinstall app in Slack, restart app
- Home tab empty: verify `app_home:write` and `app_home_opened`
- Cannot DM bot: enable messages in **App Home**
- `Cannot find module`: run `npm install` again

---

## GitHub Template (Yes, Recommended)

Yes - this is the best way to let others create their own copy quickly.

### Owner setup (one-time)

1. Push this project to GitHub
2. Open repo **Settings**
3. Enable **Template repository**
4. Share repository URL

Then others can click **Use this template** and create their own repo instantly.

### User setup from template (normal way)

```bash
git clone https://github.com/YOUR_ORG/companion-agent-template.git
cd companion-agent-template
cp .env.example .env
npm install
node app.js
```

---

## One-Command Starter Option

Yes, you can give users one command to copy the template locally:

```bash
npx degit YOUR_ORG/companion-agent-template my-slack-app && cd my-slack-app && cp .env.example .env && npm install
```

After this command, users only need to:

1. add Slack tokens in `.env`
2. run `node app.js`
3. complete Slack app setup steps above

This is the fastest low-effort onboarding flow.

---

## Other Low-Effort Ways to Share

- **GitHub Codespaces**: users run in browser, no local setup
- **Replit**: import repo and run online
- **ZIP package**: share project without `node_modules` and without `.env`

---

## Useful Video Links (YouTube)

- Slack app + Bolt basics: [https://www.youtube.com/results?search_query=slack+bolt+javascript+tutorial](https://www.youtube.com/results?search_query=slack+bolt+javascript+tutorial)
- Slack Socket Mode tutorial: [https://www.youtube.com/results?search_query=slack+socket+mode+tutorial](https://www.youtube.com/results?search_query=slack+socket+mode+tutorial)
- GitHub template repository: [https://www.youtube.com/results?search_query=github+template+repository+tutorial](https://www.youtube.com/results?search_query=github+template+repository+tutorial)
- Slack Block Kit guide: [https://www.youtube.com/results?search_query=slack+block+kit+tutorial](https://www.youtube.com/results?search_query=slack+block+kit+tutorial)

---

## Images to Add Before PDF Export

Add these screenshots in your final version:

1. Create Slack app page
2. Socket Mode token page
3. OAuth scopes page
4. `.env` in Cursor (masked tokens)
5. terminal running `node app.js`
6. Slack Home tab buttons
7. sample alert DM
8. GitHub **Use this template** button

Image placeholder format:

```md
![Socket Mode setup](images/socket-mode.png)
```

---

## Export to PDF

In Cursor Markdown preview:

1. Open `SlackApp_Instruction.md`
2. Open preview
3. Print / Save as PDF

Done.
