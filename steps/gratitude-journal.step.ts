import notifier from 'node-notifier';
import { exec } from 'child_process';
import os from 'os';
import { CronConfig, Handlers } from 'motia';

export const config: CronConfig = {
  type: 'cron',
  name: 'gratitude-journal',
  description: 'Send gratitude journal prompts',
  cron: '0 21 * * *', // 9:00 PM daily
  emits: [],
};

export const handler: Handlers['gratitude-journal'] = async ({ logger, state }) => {
  const platform = os.platform();
  
    if (platform === 'darwin') {
        // macOS → use terminal-notifier
        exec(`terminal-notifier \
          -title "Gratitude Journal" \
          -message "What are 3 things you're grateful for today?" \
          -sound default \
          -appIcon "file:///Users/bhumesh.gaur/Documents/Exploration/wellness-assistant/images/sparkle.png" \
          -contentImage "file:///Users/bhumesh.gaur/Documents/Exploration/wellness-assistant/images/sparkle.png"`,
        (err) => {
          if (err) console.error("Notification error:", err);
        });
      } else {
        // Windows/Linux → fallback to node-notifier
        notifier.notify({
          title: 'Gratitude Journal',
          message: 'What are 3 things you\'re grateful for today?',
          sound: true,
        });
      }
  logger.info("Gratitude Journal: What are 3 things you're grateful for today?", {
    scheduledTime: '9:00 PM',
    jobType: 'gratitude-journal'
  });
};