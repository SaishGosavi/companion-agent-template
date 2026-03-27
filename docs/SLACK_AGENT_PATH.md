# Slack Agent (Agentforce) Path – Step-by-Step Guide

This guide helps you achieve the same Companion Agent outcomes (proactive alerts, RCA, action buttons, Q&A, quick links, CRM security) using **Agentforce in Slack** instead of the custom Slack app. Use this path if you have or can get a Salesforce org with Agentforce and a paid Slack org.

**Non-developer?** For detailed, click-by-click instructions (get Salesforce org, connect Slack, create agent, add topics and actions, trigger alerts), see **[SETUP_AGENTFORCE_IN_SLACK.md](SETUP_AGENTFORCE_IN_SLACK.md)**.

## Can you achieve everything with a Slack Agent?

Yes. All six outcomes are possible with Agentforce in Slack:

| Outcome | How |
|--------|-----|
| Proactive alerts | A Monitor Agent (or Flow-triggered agent) uses `send_dm` to send a DM to the right user with alert context. |
| RCA in message | Include the root-cause summary in the message text (or a follow-up in the same thread). |
| Buttons / execute fixes | `send_dm` supports `interactive_blocks` (e.g. buttons). Add "Continue with Agentforce"–style buttons; the agent can continue in the thread or trigger Salesforce actions. |
| Q&A (@mention / DM) | Users @mention the agent or talk in a DM; the agent replies with knowledge and CRM access. |
| Quick links | Add a link button in `interactive_blocks` or a URL in the message to the Command Center dashboard. |
| Security / CRM | Agentforce respects Salesforce CRM permissions. |

References: [Getting started with Agentforce in Slack](https://docs.slack.dev/ai/getting-started-with-agentforce/), [Customizing Agentforce with custom Slack actions](https://docs.slack.dev/ai/customizing-agentforce-agents-with-custom-slack-actions).

---

## Prerequisites

- **Salesforce org** with Agentforce (e.g. [Developer Edition](https://developer.salesforce.com/signup), or [Trailhead Agentforce for Slack org](https://trailhead.salesforce.com/promo/orgs/agentforce-for-slack-on-trailhead)).
- **Slack org** on a paid plan (or sandbox). [Agentforce in Slack is available on paid Slack plans](https://docs.slack.dev/ai/getting-started-with-agentforce/) without an extra add-on.
- **Connection** between Salesforce and Slack: [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack).

---

## Step-by-step (non-developer)

### 1. Create or get a Salesforce org with Agentforce

- Sign up for [Salesforce Developer Edition](https://developer.salesforce.com/signup) or use a [Trailhead org pre-configured for Agentforce for Slack](https://trailhead.salesforce.com/promo/orgs/agentforce-for-slack-on-trailhead).
- Ensure Agentforce is enabled in your org (available in Developer Edition and many paid editions).

### 2. Create or get a Slack org and connect it to Salesforce

- Use a paid Slack workspace or a [developer sandbox](https://api.slack.com/developer-program).
- In Slack org settings, go to **Salesforce** → **Agentforce** and follow [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack) to link your Salesforce org to Slack.

### 3. Set up and manage Agentforce in Slack

- Follow [Set up and manage Agentforce in Slack](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack).
- Enable agents and install your agent to the workspace(s) where you want Companion Agent–style behavior.

### 4. Build the agent in Agent Builder (Salesforce)

- In Salesforce, open **Agent Builder** (or your org’s agent configuration).
- **Topics**: Create topics such as “Insurance alerts”, “Dashboard summary”, “Escalations” so the agent knows when to send alerts or answer questions.
- **Actions**: Use **standard Slack Agent Actions** (e.g. **Send DM** / `send_dm`) with:
  - **message**: Alert text with numbered points, RCA, and metric snapshot (matching your reference layout as closely as you like).
  - **interactive_blocks**: Buttons (e.g. “Trigger incentive campaign”, “Initiate new agency contracts”, “Visit Command Center”).
- **Proactive alerts**: Configure a **Monitor Agent** (or a Flow-triggered agent) that runs when an “alert” condition fires (e.g. Flow from a custom object, webhook from a monitoring system, or scheduled run). In that flow or agent, call the Send DM action with the right message and buttons for alert1, alert2, or alert3.

### 5. Triggering demo alerts (alert1, alert2, alert3)

- **Option A – Salesforce Flow**: Create a Flow that runs when a record is updated or when a button is clicked (e.g. on a custom “Demo Alert” record or a screen flow). Pass the alert type (alert1/2/3) as input; the flow invokes the agent or a Send DM action with the corresponding message and buttons.
- **Option B – Webhook**: Expose a webhook (e.g. from Salesforce Flow or an external service) that receives a POST with `alertType: "alert1"` (or alert2/alert3) and invokes the agent or Send DM with that context.
- **Option C – Scheduled flow**: Run a scheduled flow every few minutes that sends one of the three alert types to a test user (good for demos).

No separate “Trigger Alert 1/2/3” UI in Slack is required unless you want it; then you can add a custom Slack app or shortcut that calls your Salesforce webhook/API.

### 6. Test

- In Slack, receive the proactive DM from the Monitor Agent/Flow.
- Click the suggested action buttons and confirm the agent responds in the thread or performs the expected action.
- @mention the agent in a channel or send a DM and ask for a dashboard summary, RCA, or escalations to verify Q&A and quick links.

---

## When to use this path

- You **have or will use** Salesforce and Agentforce.
- You want **real CRM-backed** security and data (no simulated permissions).
- You are okay with **Salesforce + Slack** setup and (optionally) **Flow** or **webhook** to trigger proactive alerts.

---

## If you don’t have Salesforce / Agentforce

Use the **custom Slack app** path instead: see the main [README](README.md) in this repo. That app provides the same demo (proactive alerts, RCA, buttons, Q&A, quick links) with simulated data and no Salesforce dependency.
