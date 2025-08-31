import notifier from 'node-notifier';
import { exec } from 'child_process';
import os from 'os';

import { CronConfig, Handlers } from 'motia';

export const config: CronConfig = {
  type: 'cron',
  name: 'hydration-reminder',
  description: 'Send hydration reminders',
  cron: '*/90 10-18 * * *', // Every 1h 30m during work hours

  emits: [],
};

export const handler: Handlers['hydration-reminder'] = async ({ logger }) => {
  const platform = os.platform();

  if (platform === 'darwin') {
    // macOS → use terminal-notifier
    exec(`terminal-notifier \
      -title "Hydration Reminder" \
      -message "Time to drink water!" \
      -sound default \
      -appIcon "file:///Users/bhumesh.gaur/Documents/Exploration/wellness-assistant/images/water-drop.png" \
      -contentImage "file:///Users/bhumesh.gaur/Documents/Exploration/wellness-assistant/images/water-drop.png"`,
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

  logger.info('Hydration Reminder: Time to drink water!', {
    scheduledTime: 'work hours',
    jobType: 'hydration-reminder'
  });
};
