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

const profilesKey = "wavepoint.profiles.v2";
let state = { active: 0, profiles: [{ name: "Demo", tasks: samples }] };
let writable = true;
try {
  const saved = localStorage.getItem(profilesKey);
  const legacy = localStorage.getItem(storageKey);
  if (saved) state = JSON.parse(saved);
  else if (legacy) state.profiles[0].tasks = JSON.parse(legacy);
} catch {
  writable = false;
  warnStorage();
}

function profile() {
  return state.profiles[state.active];
}

function persist() {
  if (!writable) return;
  try {
    localStorage.setItem(profilesKey, JSON.stringify(state));
  } catch {
    warnStorage();
  }
}

function statusFor(task, now) {
  if (task.completed === now.toDateString()) return "Completed";
  return now.toTimeString().slice(0, 5) > task.end ? "Missed" : "Pending";
}

function reminderFor(room, now) {
  const time = now.toTimeString().slice(0, 5);
  return profile().tasks.find(task =>
    task.room === room && task.start <= time && statusFor(task, now) === "Pending"
  );
}
