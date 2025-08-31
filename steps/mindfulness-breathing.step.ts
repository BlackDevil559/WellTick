import notifier from 'node-notifier';
import { exec } from 'child_process';
import os from 'os';
import { CronConfig, Handlers } from 'motia';

export const config: CronConfig = {
  type: 'cron',
  name: 'mindfulness-breathing',
  description: 'Send mindfulness breathing reminders',
  cron: '0 */1 10-18 * * *', // Every 1h during work hours
  emits: [],
};

export const handler: Handlers['mindfulness-breathing'] = async ({ logger, state }) => {
  const platform = os.platform();

  if (platform === 'darwin') {
      // macOS → use terminal-notifier
      exec(`terminal-notifier \
        -title "Mindfulness Breathing" \
        -message "Take 5 deep breaths." \
        -sound default \
        -appIcon "file:///Users/bhumesh.gaur/Documents/Exploration/wellness-assistant/images/breath.png" \
        -contentImage "file:///Users/bhumesh.gaur/Documents/Exploration/wellness-assistant/images/breath.png"`,
      (err) => {
        if (err) console.error("Notification error:", err);
      });
    } else {
      // Windows/Linux → fallback to node-notifier
      notifier.notify({
        title: 'Mindfulness Breathing',
        message: 'Take 5 deep breaths.',
        sound: true,
      });
    }
  logger.info('Mindfulness Breathing: Take 5 deep breaths.', {
    scheduledTime: 'work hours',
    jobType: 'mindfulness-breathing'
  });
};