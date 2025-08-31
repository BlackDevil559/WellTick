import { schedule } from 'node-cron';
import './steps/hydration-reminder.step';
import './steps/posture-check.step';
import './steps/eye-exercise.step';
import './steps/stand-walk.step';
import './steps/mindfulness-breathing.step';
import './steps/gratitude-journal.step';

console.log('Wellness Assistant started successfully!');
console.log('Running scheduled tasks during work hours (10:00 AM - 6:30 PM)');