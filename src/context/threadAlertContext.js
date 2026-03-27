/**
 * In-memory store: which alert was sent in which (channel, thread).
 * When the user replies in that thread, we attach this alert as context for Groq.
 */

const store = new Map();

function key(channelId, messageTs) {
  return `${channelId}:${messageTs}`;
}

function setAlertForThread(channelId, messageTs, alert) {
  if (!channelId || !messageTs || !alert) return;
  store.set(key(channelId, messageTs), alert);
}

function getAlertForThread(channelId, threadTs) {
  if (!channelId || !threadTs) return null;
  return store.get(key(channelId, threadTs)) || null;
}

module.exports = {
  setAlertForThread,
  getAlertForThread,
};
