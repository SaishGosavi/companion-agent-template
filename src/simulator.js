/**
 * Proactive alert sender: used by slash command and App Home trigger buttons.
 * For a timer-based demo, call sendAlertToUser(client, userId, getRandomAlertId()) on an interval.
 */

const { sendAlertToUser, getRandomAlertId } = require('./handlers/alerts');

module.exports = {
  sendAlertToUser,
  getRandomAlertId,
};
