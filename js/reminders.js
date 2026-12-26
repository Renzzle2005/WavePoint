const storageKey = "wavepoint.schedule.v1";
const samples = [
  ["bedroom", "Make your bed"],
  ["kitchen", "Fill your water bottle"],
  ["living-room", "Check your calendar"],
  ["bathroom", "Brush your teeth"],
].map(([room, title]) => ({ room, title, start: "00:00", end: "23:59" }));

function warnStorage() {
  document.getElementById("warning").textContent =
    "Storage unavailable. Changes may be lost when you reload.";
}

let reminders = samples;
try {
  const saved = localStorage.getItem(storageKey);
  if (saved !== null) reminders = JSON.parse(saved);
} catch {
  warnStorage();
}

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(reminders));
  } catch {
    warnStorage();
  }
}

function reminderFor(room, now) {
  const time = now.toTimeString().slice(0, 5);
  return reminders.find(task =>
    task.room === room && task.start <= time && time <= task.end &&
    task.completed !== now.toDateString()
  );
}
