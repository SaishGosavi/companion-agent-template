/**
 * Sample alerts for Companion Agent.
 * alert1: Holiday Running Initiative (marketing / acquisition)
 * alert2: ED Projected Agency Spend (healthcare / staffing)
 * alert3: SLA Breach Risk (customer service / ticket queue)
 */

const ALERTS = {
  alert1: {
    id: 'alert1',
    type: 'holiday_marketing',
    title: 'Holiday Running Initiative off-track: 9% behind acquisition goal',
    severity: 'high',
    rca_intro: 'The critical prediction is driven by multiple marketing execution risks that may reduce campaign performance and operational efficiency.',
    alert_points: [
      '• *Content Delay:* Influencer campaign content is delayed, which may reduce reach during the highest-demand week.',
      '• *Budget Constraint:* Paid social spend is accelerating; the allocated budget is projected to be exhausted within three days.',
      '• *Capacity Constraint:* Two regional campaigns are currently over capacity in North America, increasing the risk of missed launch dates.',
    ],
    rca_summary: null,
    metric_snapshot: {
      name: 'Acquisition Goal Forecast',
      value: '-9.0%',
      trend: '+10% vs last week',
      source: 'Tableau Metric',
    },
    metric_image: { type: 'static', file: 'assets/metric-cards/alert1.png' },
    dashboard_path: '/dashboard/acquisition-forecast',
    suggested_actions: [
      {
        action_id: 'shift_influencer_calendar',
        label: 'Shift Influencer Content Calendar',
        button_label: 'Shift Calendar +5 Days',
        description: 'Shifting the influencer content calendar forward by five days ensures campaign assets are released before peak demand, mitigating delays and maximizing reach during high-engagement periods.',
      },
      {
        action_id: 'reallocate_paid_social',
        label: 'Reallocate Paid Social Budget',
        button_label: 'Reallocate $175K',
        description: 'Reallocates $175K to paid social by shifting budget from lower-performing email campaigns to prevent early budget exhaustion. Campaign 1: $55K · Campaign 2: $45K · Campaign 3: $75K.',
      },
      {
        action_id: 'reassign_regional_campaign',
        label: 'Reassign Regional Campaign',
        button_label: 'Reassign to EU Team',
        description: 'Reassigns one regional campaign to the EU performance marketing team, leveraging their available bandwidth following the recent increase in headcount.',
      },
    ],
  },

  alert2: {
    id: 'alert2',
    type: 'ed_agency_spend',
    title: 'Deviation in Projected Agency Spend — Emergency Department (ED), Week of March 15',
    severity: 'high',
    rca_intro: 'The projected surge in Emergency Department (ED) volume is driven by a combination of external factors identified by the model:',
    alert_points: [
      '1. *Weather Data:* A severe temperature drop is forecast for the region in ~18 days, historically correlated with respiratory presentations.',
      '2. *Public Health Signal:* Wastewater viral load in local ZIP codes shows a sharp rise in Influenza A, typically preceding ED admissions by ~14 days.',
    ],
    rca_summary: 'Similar weather and viral patterns in 2018 resulted in a staffing deficit of 12 nurses per shift.',
    metric_snapshot: {
      name: 'Agency Spend Forecast',
      value: '1.4M',
      trend: '+20% vs last week',
      source: 'Tableau Metric',
    },
    metric_image: { type: 'static', file: 'assets/metric-cards/alert2.png' },
    dashboard_path: '/dashboard/agency-spend',
    suggested_actions: [
      {
        action_id: 'trigger_incentive_campaign',
        label: 'Trigger Incentive Campaign',
        button_label: 'Trigger Incentives',
        description: 'Notifications to the internal float pool to book shifts March 15–20 at 1.2× base rate; projected savings ~$25,000 in agency premiums.',
      },
      {
        action_id: 'initiate_agency_contracts',
        label: 'Initiate New Agency Contracts',
        button_label: 'New Agency Contracts',
        description: 'Secure 10 agency nurses at standard contract rates (vs crisis rates) now, locking in cost savings before the demand surge.',
      },
    ],
  },

  alert3: {
    id: 'alert3',
    type: 'sla_breach_risk',
    title: 'SLA Breach Risk Alert',
    severity: 'critical',
    rca_intro: null,
    alert_points: [
      '1. 12 open tickets are approaching SLA (within 2 hours of breach).',
      '2. Average resolution time has increased by 25% this week.',
    ],
    rca_summary: 'Similar volume and resolution patterns in 2018 resulted in a staffing deficit and five SLA breaches. Current queue suggests need for reallocation or exception approvals.',
    metric_snapshot: {
      name: 'Open tickets near SLA',
      value: '12',
      unit: 'tickets',
      trend: '5 more than yesterday',
      source: 'Ticket System',
    },
    metric_image: null,
    dashboard_path: '/dashboard/sla-tickets',
    suggested_actions: [
      {
        action_id: 'approve_exception',
        label: 'Approve Exception',
        button_label: 'Approve Exception',
        description: 'Extend SLA for the 12 at-risk tickets in the current queue; exception batch flagged for manager review.',
      },
      {
        action_id: 'escalate',
        label: 'Escalate to Manager',
        button_label: 'Escalate to Manager',
        description: 'Escalate the queue to the on-call manager for immediate reallocation of available agents.',
      },
      {
        action_id: 'view_dashboard',
        label: 'Visit Command Center',
        button_label: 'Visit Command Center',
        description: 'Open the SLA dashboard for a full ticket-level breakdown.',
      },
    ],
  },
};

function getAlert(alertId) {
  return ALERTS[alertId] || null;
}

function getAllAlerts() {
  return Object.values(ALERTS);
}

function getAlertIds() {
  return Object.keys(ALERTS);
}

function getAlertSummaries() {
  return Object.values(ALERTS).map((a) => ({
    id: a.id,
    title: a.title,
    severity: a.severity,
    short_description: a.rca_intro || a.rca_summary || (a.alert_points && a.alert_points[0]) || '',
    action_count: a.suggested_actions ? a.suggested_actions.filter((x) => x.action_id !== 'view_dashboard').length : 0,
    action_labels: a.suggested_actions ? a.suggested_actions.map((x) => x.label) : [],
  }));
}

module.exports = {
  ALERTS,
  getAlert,
  getAllAlerts,
  getAlertIds,
  getAlertSummaries,
};
