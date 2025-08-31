import notifier from 'node-notifier';
import { exec } from 'child_process';
import os from 'os';
import { CronConfig, Handlers } from 'motia';

export const config: CronConfig = {
  type: 'cron',
  name: 'eye-exercise',
  description: 'Send eye exercise reminders',
  cron: '*/20 10-18 * * *', // Every 20m during work hours
  emits: [],
};

export const handler: Handlers['eye-exercise'] = async ({ logger, state }) => {
  const platform = os.platform();

  if (platform === 'darwin') {
      // macOS → use terminal-notifier
      exec(`terminal-notifier \
        -title "Eye Exercise" \
        -message "Look 20 feet away for 20 seconds!" \
        -sound default \
        -appIcon "file:///Users/bhumesh.gaur/Documents/Exploration/wellness-assistant/images/eye.png" \
        -contentImage "file:///Users/bhumesh.gaur/Documents/Exploration/wellness-assistant/images/eye.png"`,
      (err) => {
        if (err) console.error("Notification error:", err);
      });
    } else {
      // Windows/Linux → fallback to node-notifier
      notifier.notify({
        title: 'Hydration Reminder',
        message: 'Time to drink water!',
        sound: true,
      });
    }
  logger.info('Eye Exercise: Look 20 feet away for 20 seconds!', {
    scheduledTime: 'work hours',
    jobType: 'eye-exercise'
  });
};