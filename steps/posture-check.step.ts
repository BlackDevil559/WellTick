import notifier from 'node-notifier';
import { exec } from 'child_process';
import os from 'os';
import { CronConfig, Handlers } from 'motia';

export const config: CronConfig = {
  type: 'cron',
  name: 'posture-check',
  description: 'Send posture check reminders',
  cron: '*/45 10-18 * * *', // Every 45m during work hours
  emits: [],
};

export const handler: Handlers['posture-check'] = async ({ logger, state }) => {
  const platform = os.platform();

  if (platform === 'darwin') {
      // macOS → use terminal-notifier
      exec(`terminal-notifier \
        -title "Posture Check" \
        -message "Sit straight! Stretch your shoulders!" \
        -sound default \
        -appIcon "file:///Users/bhumesh.gaur/Documents/Exploration/wellness-assistant/images/chair.png" \
        -contentImage "file:///Users/bhumesh.gaur/Documents/Exploration/wellness-assistant/images/chair.png"`,
      (err) => {
        if (err) console.error("Notification error:", err);
      });
    } else {
      // Windows/Linux → fallback to node-notifier
      notifier.notify({
        title: 'Posture Check',
        message: 'Sit straight! Stretch your shoulders!',
        sound: true,
      });
    }
  logger.info('Posture Check: Sit straight! Stretch your shoulders!', {
    scheduledTime: 'work hours',
    jobType: 'posture-check'
  });
};