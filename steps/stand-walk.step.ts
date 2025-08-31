import notifier from 'node-notifier';
import { exec } from 'child_process';
import os from 'os';
import { CronConfig, Handlers } from 'motia';

export const config: CronConfig = {
  type: 'cron',
  name: 'stand-walk',
  description: 'Send stand & walk reminders',
  cron: '0 */2 10-18 * * *', // Every 2h during work hours
  emits: [],
};

export const handler: Handlers['stand-walk'] = async ({ logger, state }) => {
  const platform = os.platform();

  if (platform === 'darwin') {
      // macOS → use terminal-notifier
      exec(`terminal-notifier \
        -title "Stand & Walk" \
        -message "Take a 5-minute walk!" \
        -sound default \
        -appIcon "file:///Users/bhumesh.gaur/Documents/Exploration/wellness-assistant/images/walk.png" \
        -contentImage "file:///Users/bhumesh.gaur/Documents/Exploration/wellness-assistant/images/walk.png"`,
      (err) => {
        if (err) console.error("Notification error:", err);
      });
    } else {
      // Windows/Linux → fallback to node-notifier
      notifier.notify({
        title: 'Stand & Walk',
        message: 'Take a 5-minute walk!',
        sound: true,
      });
    }
  logger.info('Stand & Walk: Take a 5-minute walk!', {
    scheduledTime: 'work hours',
    jobType: 'stand-walk'
  });
};