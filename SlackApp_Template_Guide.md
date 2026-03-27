# Slack App Template Guide (Shareable)

This file is made for sharing with others as a **ready-to-use template guide**.

Use this when publishing your project to GitHub so anyone can copy it, configure Slack, and run it quickly using Cursor.

---

## What Others Will Build

A Slack app that can:

- send demo alerts in DM
- show action buttons
- answer DM and `@mention` questions
- run a local web console at `http://localhost:3000`

---

## Fast Start (for users who copy your template)

Open Cursor terminal and run:

```bash
git clone https://github.com/YOUR_ORG/companion-agent-template.git
cd companion-agent-template
cp .env.example .env
npm install
node app.js
```

Then complete Slack setup (below) and add tokens to `.env`.

---

## Slack Setup (Required)

Go to [https://api.slack.com/apps](https://api.slack.com/apps)

1. Create app from scratch (`Companion Agent`)
2. Enable **Socket Mode**
3. Generate App token (`xapp-...`) with `connections:write`
4. Add bot scopes:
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
5. Add bot events:
   - `app_mention`
   - `message.im`
   - `app_home_opened`
6. Create slash command: `/companion-demo-alert`
7. Install app to workspace
8. Copy Bot token (`xoxb-...`)

---

## `.env` Setup

Copy `.env.example` to `.env`, then set:

```env
SLACK_BOT_TOKEN=xoxb-...
SLACK_APP_TOKEN=xapp-...
DASHBOARD_BASE_URL=https://command-center.example.com
PORT=3000
SLACK_DEMO_USER_ID=U0123456789
PUBLIC_BASE_URL=
```

Optional:

```env
GROQ_API_KEY=your_key_here
```

Do not share `.env`.

---

## Run and Test

In Cursor terminal:

```bash
node app.js
```

Test in Slack:

1. Open app Home tab
2. Click **Trigger Alert 1/2/3**
3. Use `/companion-demo-alert`
4. Ask in DM or `@mention`

Test web console:

- Open `http://localhost:3000`
- Click alert card -> **Test on Slack**

---

## Make This Repo a GitHub Template

### One-time owner steps

1. Push project to GitHub
2. Open repository **Settings**
3. Enable **Template repository**
4. Share repo URL

Now users can click **Use this template** and create their own copy.

---

## Optional One-Command Copy (No Git History)

Users can copy template in one command:

```bash
npx degit YOUR_ORG/companion-agent-template my-slack-app && cd my-slack-app && cp .env.example .env && npm install
```

Then they only need to:

1. fill `.env`
2. run `node app.js`
3. finish Slack setup

---

## What to Include Before Sharing on GitHub

- Keep `.env.example` with placeholders only
- Ensure `.env` is excluded in `.gitignore`
- Keep setup docs clear and short
- Add screenshots if sharing as PDF

---

## Useful Links

- Slack Bolt quickstart: [https://slack.dev/bolt-js/tutorial/getting-started](https://slack.dev/bolt-js/tutorial/getting-started)
- Slack Socket Mode: [https://docs.slack.dev/tools/bolt-js/concepts/socket-mode](https://docs.slack.dev/tools/bolt-js/concepts/socket-mode)
- Slack App Manifests: [https://docs.slack.dev/app-manifests](https://docs.slack.dev/app-manifests)
- GitHub template docs: [https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template)

