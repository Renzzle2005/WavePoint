const care = byId("care");
const form = byId("schedule");
const where = byId("where");
const feedback = byId("feedback");
const roomNames = new Map();
for (const option of roomSelector.options) {
  where.append(option.cloneNode(true));
  roomNames.set(option.value, option.textContent);
}

function renderSchedule() {
  const list = byId("tasks");
  list.replaceChildren();
  if (!reminders.length) list.textContent = "No reminders yet.";
  for (const task of reminders) {
    const row = document.createElement("li");
    row.className = "row";
    const info = document.createElement("div");
    info.textContent = task.title;
    const detail = document.createElement("small");
    const done = task.completed === new Date().toDateString();
    detail.textContent = roomNames.get(task.room) + " · " +
      task.start + " – " + task.end + (done ? " · Completed today" : "");
    info.append(detail);
    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove " + task.title);
    remove.addEventListener("click", () => {
      if (!confirm("Remove “" + task.title + "” from the daily schedule?")) return;
      reminders = reminders.filter(item => item !== task);
      updateSchedule("Reminder removed.");
      byId("close-care").focus();
    });
    row.append(info, remove);
    list.append(row);
  }
}

function updateSchedule(status) {
  persist();
  refresh();
  renderSchedule();
  feedback.textContent = status;
}

byId("manage").addEventListener("click", () => {
  feedback.textContent = "";
  if (!byId("task").value) where.value = currentRoom;
  renderSchedule();
  care.showModal();
  care.scrollTop = 0;
});
byId("close-care").addEventListener("click", () => care.close());

const startInput = byId("start");
const endInput = byId("end");
form.addEventListener("input", () => {
  endInput.setCustomValidity("");
  feedback.textContent = "";
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const title = byId("task").value.trim();
  const room = where.value;
  const start = startInput.value;
  const end = endInput.value;
  if (!title) return;
  if (end < start) {
    endInput.setCustomValidity("Choose an end time on or after the start time.");
    endInput.reportValidity();
    return;
  }
  reminders.unshift({ title, room, start, end });
  updateSchedule("Added “" + title + "” in " + roomNames.get(room) + ".");
  form.reset();
  where.value = room;
});
