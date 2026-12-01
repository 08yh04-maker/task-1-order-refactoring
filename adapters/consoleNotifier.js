const { Notifier } = require("../ports/notifier");

class ConsoleNotifier extends Notifier {
  async notify(user, message) {
    console.log(`[notify] -> ${user.email}: ${message}`);
  }
}

module.exports = { ConsoleNotifier };
