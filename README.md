# Project: Wellness Assistant (Motia + Background Service)

## What It Does

A Motia-powered personal wellness assistant that:

- Runs cron jobs during your work hours (10:00 AM → 6:30 PM).
- Shows Mac desktop notifications via node-notifier.
- Logs all events to Motia Workbench UI (http://localhost:8989).
- Keeps running in the background even if you close your terminal.

## Scheduled Reminders

- 💧 Hydration → Every 1h 30m
  → "Time to drink water!"

- 🪑 Posture Check → Every 45m
  → "Sit straight! Stretch your shoulders!"

- 👀 Eye Exercise → Every 20m
  → "Look 20 feet away for 20 seconds!"

- 🚶 Stand & Walk → Every 2h
  → "Take a 5-minute walk!"

- 🌬 Mindfulness Breathing → Every 1h
  → "Take 5 deep breaths."

- ✨ Gratitude Journal Prompt → 9:00 PM
  → "What are 3 things you're grateful for today?"

(1–5 only run during 10 AM–6:30 PM work hours)

## Tech Stack

- Motia → unified backend framework with cron + Workbench.
- node-notifier → Mac desktop notifications.
- pm2 → background process manager.

## Project Structure

```
wellness-assistant/
├── steps/
│   ├── hydration-reminder.ts
│   ├── posture-check.ts
│   ├── eye-exercise.ts
│   ├── stand-walk.ts
│   ├── mindfulness-breathing.ts
│   └── gratitude-journal.ts
├── package.json
├── tsconfig.json
└── ecosystem.config.js
```

## Running It

### Install dependencies

```bash
npx motia@latest create -i wellness-assistant
cd wellness-assistant
npm install
```

### Start in background

```bash
pm2 start ecosystem.config.js
```

### See logs anytime

```bash
pm2 logs wellness-assistant
```

### Stop it

```bash
pm2 stop wellness-assistant
```

## End Result

Your Wellness Assistant will:

- Remind you to hydrate, stretch, walk, and breathe.
- Prompt you at 9 PM to reflect with gratitude.
- Run automatically in background on your Mac.
- You'll have both:
  - Notifications on screen 📢
  - Motia Workbench UI for logs/history 📊