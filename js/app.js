const byId = id => document.getElementById(id);
const message = byId("reminder-text");
const complete = byId("complete-btn");
const speak = byId("speak-btn");
const speech = window.speechSynthesis;
const auto = byId("auto");
let currentRoom, activeTask, lastMinute, announce = false;
message.setAttribute("role", "status");

function read(text) {
  speech.cancel();
  const voice = new SpeechSynthesisUtterance(text);
  voice.onerror = event => {
    if (!["canceled", "interrupted"].includes(event.error))
      byId("audio-note").textContent = "Speech unavailable. Try Read Aloud.";
  };
  speech.speak(voice);
}

auto.disabled = !speech;
if (!speech) byId("audio-note").textContent = "Speech unavailable in this browser.";
auto.onclick = () => {
  announce = !announce;
  auto.setAttribute("aria-pressed", announce);
  auto.textContent = announce ? "Auto speech on" : "Auto speech off";
  if (announce) read(activeTask?.title || "Spoken reminders enabled");
  else speech.cancel();
};

function refresh(now = new Date()) {
  const task = reminderFor(currentRoom, now);
  const changed = activeTask !== task;
  if (changed) speech?.cancel();
  activeTask = task;
  const finished = profile().tasks.some(item =>
    item.room === currentRoom && item.completed === now.toDateString()
  );
  const text = task?.title || (finished ? "Task completed!" : "No active reminders");
  if (message.textContent !== text) message.textContent = text;
  byId("person").textContent = profile().name + " · Today's reminders";
  complete.hidden = !task;
  speak.hidden = !task || !speech;
  if (changed && announce && task && !byId("care").open) read(text);
}

complete.onclick = () => {
  if (!activeTask) return;
  activeTask.completed = new Date().toDateString();
  persist();
  refresh();
  if (!activeTask) mapRooms.get(currentRoom).focus();
};

speak.onclick = () => read(message.textContent);

function updateClock() {
  const now = new Date();
  const minute = Math.floor(now.getTime() / 60000);
  if (minute === lastMinute) return;
  lastMinute = minute;
  byId("clock").textContent = now.toLocaleTimeString([], {
    hour: "numeric", minute: "2-digit",
  });
  refresh(now);
  if (byId("care").open) renderSchedule();
}

watchRoom(room => {
  currentRoom = room;
  for (const [id, tile] of mapRooms) tile.setAttribute("aria-pressed", id === room);
  byId("place").textContent = roomSelector.selectedOptions[0].textContent;
  refresh();
});
updateClock();
setInterval(updateClock, 1000);
