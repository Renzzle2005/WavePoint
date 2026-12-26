const byId = id => document.getElementById(id);
const message = byId("reminder-text");
const complete = byId("complete-btn");
const speak = byId("speak-btn");
const speech = window.speechSynthesis;
let currentRoom, activeTask, lastMinute;
message.setAttribute("role", "status");

function refresh(now = new Date()) {
  const task = reminderFor(currentRoom, now);
  if (activeTask !== task) speech?.cancel();
  activeTask = task;
  const finished = reminders.some(item =>
    item.room === currentRoom && item.completed === now.toDateString()
  );
  const text = task?.title || (finished ? "Task completed!" : "No active reminders");
  if (message.textContent !== text) message.textContent = text;
  complete.hidden = !task;
  speak.hidden = !task || !speech;
}

complete.addEventListener("click", () => {
  if (!activeTask) return;
  activeTask.completed = new Date().toDateString();
  persist();
  refresh();
  roomSelector.focus();
});

speak.addEventListener("click", () => {
  speech.cancel();
  speech.speak(new SpeechSynthesisUtterance(message.textContent));
});

function updateClock() {
  const now = new Date();
  const minute = Math.floor(now.getTime() / 60000);
  if (minute === lastMinute) return;
  lastMinute = minute;
  byId("clock").textContent = now.toLocaleTimeString([], {
    hour: "numeric", minute: "2-digit",
  });
  refresh(now);
}

watchRoom(room => {
  currentRoom = room;
  refresh();
});
updateClock();
setInterval(updateClock, 1000);
