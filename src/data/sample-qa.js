/**
 * Sample Q&A for @mention and DM (insurance CS manager use case).
 * Match by keywords; optional Groq fallback when GROQ_API_KEY is set.
 */

const QA_PAIRS = [
  {
    keywords: ['summarize', 'dashboard', 'summary', 'overview'],
    answer: '**Dashboard summary:** Claim volume is 847 today (+12% vs last week). CSAT is 72% (target 80%). Open escalations: 14. Tickets near SLA: 12. Agency spend forecast is 1.4M (+20% vs last week). Consider reviewing the Command Center for detailed metrics.',
  },
  {
    keywords: ['why did csat drop', 'csat drop', 'satisfaction drop', 'customer satisfaction'],
    answer: 'CSAT dropped likely due to higher wait times in the last week and an increase in repeat contacts. Similar trends in 2023 were linked to understaffing during the renewal period. Check the CSAT & Escalations dashboard for breakdown by channel.',
  },
  {
    keywords: ['last alert', 'explain the alert', 'explain alert', 'what was the alert'],
    answer: 'I don\'t have context of your last alert in this session. When you receive an alert, the message includes a root cause summary. You can also trigger Alert 1, 2, or 3 from the Companion Agent Home tab to see sample alerts.',
  },
  {
    keywords: ['claim volume', 'current claim', 'claims today', 'how many claims'],
    answer: '**Current claim volume:** 847 claims today (+12% vs last week). Agency spend forecast is 1.4M, +20% vs last week. For more detail, open the Command Center.',
  },
  {
    keywords: ['escalations', 'open escalations', 'list escalations', 'pending escalations'],
    answer: '**Open escalations:** 14 unresolved. Top categories: policy disputes (6), claims follow-up (5), billing (3). Use "Assign to Tier 2" from the CSAT alert or open the Command Center to manage the queue.',
  },
  {
    keywords: ['sla', 'tickets', 'breach', 'near sla'],
    answer: '**SLA status:** 12 open tickets are within 2 hours of SLA breach. Average resolution time is up 25% this week. Consider "Approve exception" or "Escalate to manager" from the SLA alert, or open the Command Center.',
  },
];

function findAnswer(text) {
  if (!text || typeof text !== 'string') return null;
  const normalized = text.toLowerCase().trim();
  for (const pair of QA_PAIRS) {
    const match = pair.keywords.some((kw) => normalized.includes(kw.toLowerCase()));
    if (match) return pair.answer;
  }
  return null;
}

module.exports = {
  QA_PAIRS,
  findAnswer,
};
