# Set Up Agentforce Agent in Slack – Step-by-Step (Non-Developer)

Follow these steps in order to get an Agentforce agent working in Slack with the same outcomes as Companion Agent: **proactive alerts**, **RCA in messages**, **action buttons**, **Q&A when you @mention the agent**, **quick links to Command Center**, and **CRM-based security**.

---

## What you’ll need before starting

- A **Slack workspace** where you are an admin (or can ask an admin to connect Salesforce). Paid Slack plans support Agentforce; no extra add-on is required.
- A **Salesforce org** with Agentforce. You can get one by:
  - Signing up for **Salesforce Developer Edition** (free): [developer.salesforce.com/signup](https://developer.salesforce.com/signup), or
  - Using a **Trailhead org** that already has Agentforce for Slack: [Trailhead – Agentforce for Slack org](https://trailhead.salesforce.com/promo/orgs/agentforce-for-slack-on-trailhead).
- About **30–60 minutes** for the first-time setup.

---

## Part 1: Get a Salesforce org with Agentforce

1. Open your browser and go to **[developer.salesforce.com/signup](https://developer.salesforce.com/signup)** (or use the Trailhead link above if you prefer a pre-set org).
2. Fill in the form:
   - **First Name**, **Last Name**
   - **Email** (use a real email you can access)
   - **Role**: choose something like “Developer” or “Admin”
   - **Company**: your company name or “Demo”
   - **Country**
   - **Username**: pick a unique username (e.g. `yourname.companionagent`). Salesforce will add `.dev` or similar to make it unique.
   - Check the agreement box and complete any captcha.
3. Click **Sign up**.
4. Check your email and click the verification link. Set your **password** when prompted.
5. Log in to your new Salesforce org. You should land on the Salesforce Home or App Launcher.
6. Confirm **Agentforce** is available:
   - Click the **App Launcher** (grid icon) in the top-left.
   - Search for **“Agent”** or **“Agentforce”**. If you see **Agent Builder** or **Einstein Agent** or **Agentforce**, you’re set. If not, your edition might not include Agentforce—use the Trailhead org link above instead.

---

## Part 2: Connect Slack to Salesforce

1. In **Slack**, click your **workspace name** (top-left).
2. Open **Settings & administration** → **Workspace settings** (or **Organization settings** if you’re on Enterprise Grid).
3. In the left sidebar, find **Integrations** or **Apps** and then **Salesforce** or **Agentforce**. Alternatively, search the settings for **“Salesforce”** or **“Agentforce”**.
4. Click **Connect to Salesforce** (or similar). You may see a link like **“Set up and manage Agentforce in Slack”**—use that: [slack.com/help/articles/36218109305875](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack).
5. When Slack asks you to **choose a Salesforce org**:
   - Log in with the **username and password** of the Salesforce org you created in Part 1.
   - **Authorize** the connection so Slack can access Salesforce.
6. Complete any on-screen steps (e.g. choose workspaces where the integration is allowed). Save when prompted.
7. When finished, Slack and Salesforce are connected. You can close settings.

---

## Part 3: Create and configure your agent in Salesforce

1. In **Salesforce**, open the **App Launcher** and open **Agent Builder** (or **Einstein Agent** / **Agents**).
2. **Create a new agent**:
   - Click **New Agent** (or **Create Agent**).
   - **Name**: e.g. **Companion Agent**.
   - **Description**: e.g. “Sends proactive alerts and answers questions for insurance CS managers.”
   - Save.
3. **Add topics** (what the agent can do):
   - Open the **Topics** (or **Conversation Topics**) section for this agent.
   - Click **New Topic** (or **Add Topic**).
   - **Topic 1 – Alerts**: Name like “Insurance alerts”. In the instructions, say the agent should send proactive alerts when asked or when triggered, and include: (1) numbered alert points, (2) historical correlation (RCA), (3) metric snapshot, (4) suggested actions with buttons, (5) a “Visit Command Center” link.
   - **Topic 2 – Q&A**: Name like “Dashboard and metrics”. Instructions: when users ask to summarize the dashboard, explain CSAT, claim volume, escalations, or SLA, answer briefly and include a link to the Command Center when relevant.
   - **Topic 3 – Escalations**: Name like “Escalations”. Instructions: when users ask about open escalations or SLA, list or explain and offer a Command Center link.
   - Save each topic.
4. **Add Slack actions** so the agent can send DMs and show buttons:
   - In the agent configuration, open **Actions** (or **Slack Actions** / **Capabilities**).
   - Add the **Send DM** action (often listed as “Send DM” or “send_dm” under Slack Agent Actions). This lets the agent send a direct message to a user with text and optional buttons.
   - If there is an option for **interactive blocks** or **buttons**, enable it so you can add “Continue with Agentforce”, “Visit Command Center”, etc.
   - Save.
5. **Connect the agent to Slack**:
   - In the agent settings, find **Connections** or **Deployments**.
   - Click **Add connection** (or **Connect to Slack**).
   - Choose **Slack** and name the connection (e.g. “Slack – Companion Agent”).
   - Follow the prompts to authorize Slack. When asked, select the workspace(s) where the agent should appear.
   - Save.
6. **Activate the agent**:
   - Turn the agent **On** or **Active** so it can be used in Slack.
   - Save.

---

## Part 4: Install the agent in Slack and test Q&A

1. In **Slack**, open your **workspace**.
2. In the left sidebar, look for **Agentforce** or **Salesforce** (or click the **Apps** section and search for your agent name).
3. If your admin enabled “Show app agents” or “Agentforce”, you should see your agent (e.g. **Companion Agent**). Click it to open a conversation.
4. **Test Q&A**:
   - In the conversation, type: **Summarize the dashboard** and send.
   - Try: **Why did CSAT drop?** and **What’s the current claim volume?**
   - The agent should reply using the topics you configured (and any knowledge you added). Replies can include a “Visit Command Center” link if you set that in the action or instructions.
5. You can also **@mention the agent** in a channel (e.g. `@Companion Agent summarize the dashboard`) if the agent is installed in that channel. The agent will answer in the thread.

At this point you have **outcomes 4, 5, and 6**: Q&A, quick links (if you added them to responses), and CRM security (Agentforce respects Salesforce permissions).

---

## Part 5: Proactive alerts (alert1, alert2, alert3)

Proactive alerts are DMs the agent sends **without** the user typing first. In Agentforce this is usually done with a **Flow** or **Monitor Agent** that runs when something happens (e.g. a record is created, a webhook is called, or a schedule runs).

### Option A: Use a Flow to send a “demo” alert (recommended for demos)

1. In **Salesforce**, open **Setup** (gear icon) → **Flows** (search for “Flows” in Quick Find).
2. Click **New Flow** → choose **Record-Triggered Flow** or **Screen Flow** (for a button to trigger it). For the simplest demo, **Screen Flow** with a “Run” button is easier.
3. **Screen Flow example**:
   - Add a **Screen** that has a dropdown or buttons: “Alert 1”, “Alert 2”, “Alert 3”.
   - Add an **Action** (or **Subflow**) that calls the **Slack “Send DM”** (or the invocable action that sends a DM to a user). You may need your Salesforce admin or a developer to add this action once; it uses the Slack connection and the Send DM capability.
   - For **Send DM**, set:
     - **User**: the Slack user ID or Salesforce user linked to the CS manager you want to notify.
     - **Message**: the alert text (numbered points, RCA, metric snapshot—e.g. copy from the Companion Agent plan or your reference image).
     - **Interactive blocks**: if the action supports it, add buttons like “Trigger incentive campaign”, “Visit Command Center”.
   - Repeat or branch for Alert 1, Alert 2, Alert 3 with different message text.
4. **Activate** the flow. Run it from the flow’s “Run” or from a custom tab/page that launches the screen flow. When you choose “Alert 1” (or 2 or 3) and run it, the agent should send that alert as a DM in Slack.

**Note:** The exact steps depend on how “Send DM” is exposed in your org (e.g. via an invocable Apex action or a prebuilt action). If you don’t see “Send DM” in Flow, ask your Salesforce admin to enable the Slack Agent Actions for the agent and make sure the Flow runs in a context that has access to that action.

### Option B: Scheduled or record-triggered alerts

- **Scheduled**: Create a **Scheduled Flow** that runs every X minutes and calls the same “Send DM” action with one of the three alert messages. Good for demos where you want an alert to “fire” automatically.
- **Record-triggered**: Create a **Record-Triggered Flow** on a custom object (e.g. “Alert Request”) so when someone creates or updates a record with “Alert Type = 1”, the flow sends alert1 to the right user. This gives you “trigger by record” instead of buttons in Slack.

### Getting “Trigger Alert 1/2/3” buttons inside Slack

- The **custom Slack app** in this repo (see [README](../README.md)) provides an App Home with three buttons that send alert1/2/3 to your DM. With Agentforce only, you don’t get those buttons unless you:
  - Build a **custom Slack app** that calls a **Salesforce webhook** or API when a button is clicked, and that webhook runs a Flow which sends the DM, or
  - Use a **Screen Flow** in Salesforce (as in Option A) and open that flow in a browser or from a Salesforce tab to click “Alert 1” / “Alert 2” / “Alert 3” there; the DM still appears in Slack.

---

## Part 6: Make sure all six outcomes are covered

Use this checklist:

| # | Outcome | What to check |
|---|---------|----------------|
| 1 | **Proactive alerts** | Run your Flow (or Monitor Agent) and confirm a DM appears in Slack with alert text and metric snapshot. |
| 2 | **RCA in message** | In that DM, the message text should include a short “historical correlation” or root-cause paragraph. |
| 3 | **Buttons / execute fixes** | The DM should include buttons (e.g. “Continue with Agentforce”, “Visit Command Center”). Clicking them should do something (e.g. open a link or reply in thread), configured in your Slack action or agent. |
| 4 | **Q&A** | In Slack, @mention the agent or open a DM and ask “Summarize the dashboard”, “Why did CSAT drop?”—you should get an answer. |
| 5 | **Quick links** | Every alert and answer should include a link or button to your Command Center (e.g. “Visit Command Center”). Add the URL in the message or as a button in the Send DM action. |
| 6 | **Security / CRM** | Agentforce uses Salesforce permissions; the agent only sees data the user is allowed to see. You can say in your demo: “In production, only data you’re allowed to access is shown.” |

---

## If you get stuck

- **Slack–Salesforce connection**: [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack).
- **Agentforce in Slack (overview)**: [Set up and manage Agentforce in Slack](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack).
- **Slack developer docs (Agentforce)**: [Getting started with Agentforce in Slack](https://docs.slack.dev/ai/getting-started-with-agentforce/).
- **Proactive DMs**: Your agent must have the **Send DM** (or equivalent) action, and something (Flow, Monitor Agent, or webhook) must **trigger** that action with the right user and message. If alerts don’t appear, check that the trigger runs and that the Slack user ID or linked user is correct.

---

## If you prefer not to use Salesforce

Use the **custom Slack app** in this repo instead. It needs no Salesforce or Agentforce: you create one Slack app, add tokens to a `.env` file, and run `node app.js`. You get “Trigger Alert 1/2/3” on the app Home tab, and the same six outcomes with simulated data. See the main [README](../README.md) for setup.
