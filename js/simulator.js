// The dropdown stands in for the wearable's room signal.
const roomSelector = document.getElementById("room");

function watchRoom(onChange) {
  const reportRoom = () => onChange(roomSelector.value);
  roomSelector.addEventListener("change", reportRoom);
  reportRoom();
}
