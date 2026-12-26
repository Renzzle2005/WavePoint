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
  const now = new Date();
  const counts = { Completed: 0, Pending: 0, Missed: 0 };
  for (const task of profile().tasks) counts[statusFor(task, now)]++;
  byId("counts").replaceChildren(...Object.entries(counts).map(([label, count]) => {
    const stat = document.createElement("span");
    stat.textContent = count + " " + label;
    return stat;
  }));
  list.replaceChildren();
  if (!profile().tasks.length) list.textContent = "No reminders yet.";
  for (const task of profile().tasks) {
    const row = document.createElement("li");
    row.className = "row";
    const info = document.createElement("div");
    info.textContent = task.title;
    const detail = document.createElement("small");
    const status = statusFor(task, now);
    detail.textContent = roomNames.get(task.room) + " · " +
      task.start + " – " + task.end + " · " + status;
    info.append(detail);
    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove " + task.title);
    remove.addEventListener("click", () => {
      if (!confirm("Remove “" + task.title + "” from the daily schedule?")) return;
      profile().tasks = profile().tasks.filter(item => item !== task);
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
  speech?.cancel();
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
  profile().tasks.unshift({ title, room, start, end });
  updateSchedule("Added “" + title + "” in " + roomNames.get(room) + ".");
  form.reset();
  where.value = room;
});

const picker = byId("profile");
function populateProfiles() {
  picker.replaceChildren(...state.profiles.map((item, index) =>
    new Option(item.name, String(index))
  ));
  picker.value = String(state.active);
}

function switchProfile(index) {
  state.active = index;
  populateProfiles();
  form.reset();
  endInput.setCustomValidity("");
  where.value = currentRoom;
  updateSchedule("");
}

picker.onchange = () => switchProfile(Number(picker.value));
const nickname = byId("nickname");
nickname.oninput = () => nickname.setCustomValidity("");
byId("new-profile").onsubmit = event => {
  event.preventDefault();
  const name = nickname.value.trim();
  if (!name || state.profiles.some(item => item.name.toLowerCase() === name.toLowerCase())) {
    nickname.setCustomValidity("Enter a unique nickname.");
    nickname.reportValidity();
    return;
  }
  state.profiles.push({ name, tasks: [] });
  nickname.value = "";
  switchProfile(state.profiles.length - 1);
  byId("task").focus();
};
populateProfiles();
care.onclose = () => {
  if (announce && activeTask) read(activeTask.title);
};
