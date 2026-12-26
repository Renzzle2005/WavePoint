## Live Demo

[Try the WavePoint Simulator](https://renzzle2005.github.io/WavePoint/)

## WavePoint

WavePoint helps people with memory loss remember daily tasks in the room where they can act on them. A reminder to fill a water bottle, for example, can appear when someone enters the kitchen during breakfast.

[Try the browser demo](#try-the-browser-demo) · [Create a reminder](#create-a-reminder) · [How it works](#how-it-works)

## How WavePoint started

In February 2024, Ren Varkey Mathews and Noah Quaintance proposed WavePoint for a CTE Advanced Studies project. The goal was to help people living with early-stage Alzheimer’s or age-related memory loss manage everyday routines more independently at home.

The original prototype centered on a Raspberry Pi and a repurposed Fitbit. The March 2024 software design called for the Pi to use Bluetooth proximity to detect when the wearer was nearby, check the schedule, and present a reminder on a touchscreen and through a speaker. The wearer could then tap a button to confirm the task was done.

## The 2026 rebuild

The rebuild brings that interaction into a browser so anyone can try it without assembling the hardware. The **Simulated room** menu stands in for the wearable. The browser uses your device’s clock, displays the reminder, and can read it aloud.

This version simulates room changes. It does not connect to a Fitbit, measure Bluetooth signal strength, or emulate the Raspberry Pi itself.

## Try the browser demo

Download the repository from GitHub using **Code → Download ZIP**, extract it, and open [index.html](./index.html) in a browser. No build step or account is required.

For a consistent local address and browser storage, you can also run this command from the project folder with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [WavePoint on localhost](http://127.0.0.1:8000) and keep the terminal running. Press `Ctrl+C` to stop the server.

### Walk through the house

On your first visit, two sample reminders are available all day. Try this sequence to see how WavePoint responds to movement.

| Action | What to expect |
| --- | --- |
| Start in **Kitchen** | “Fill your water bottle” appears. |
| Click **Enable spoken reminders** | The browser reads the current reminder aloud if speech is supported. |
| Switch to **Living room** | “Check your calendar” appears and is read aloud. |
| Click **I’m done** | The calendar task is marked **Completed today**. |
| Switch to **Bedroom** | With no reminder scheduled there, the screen says “You’re all caught up here.” |
| Return to **Kitchen** | The water bottle reminder is still waiting because you left it unfinished. |

To preview a smaller touchscreen in Chrome, open Developer Tools, toggle the device toolbar, and select a phone or tablet. Use **Simulated room** to move between rooms in this view too.

## Create a reminder

1. Open **Add a daily reminder**.
2. Enter a task such as **Put the book on the nightstand**.
3. Choose **Bedroom** and set **From** and **Until** to a time range that includes the current time. For an all-day test, use `00:00` through `23:59`.
4. Click **Save**, then select **Bedroom** under **Simulated room**.
5. Click **Read aloud** to hear the task or **I’m done** to complete it for today.

To test the clock, set the start time a minute ahead and stay in the selected room with the page open. The reminder should appear when the start minute arrives.

## How it works

WavePoint checks the selected room, local time, and completion date. It shows one matching reminder at a time. Completing a task reveals the next eligible one. Leaving the room keeps unfinished tasks available until their time window ends.

- **Daily schedule** — Both the start and end minutes count. For an overnight routine, create two reminders split at midnight.
- **Storage** — Reminders and completion dates stay in the current browser’s local storage when available. **Remove** deletes a reminder from future days too.
- **Speech** — Enable speech after opening the page. Available voices depend on the browser and operating system.
- **Availability** — Keep the page open and active during testing. The prototype does not send background alerts or sync across devices.

WavePoint is an experimental prototype. It should not be relied on for emergency alerts or safety-critical care.
