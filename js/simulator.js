// The dropdown stands in for the wearable's room signal.
const roomSelector = document.getElementById("room");

function watchRoom(onChange) {
  const reportRoom = () => onChange(roomSelector.value);
  roomSelector.addEventListener("change", reportRoom);
  reportRoom();
}

// Furniture symbols follow the same room order as the accessible select.
const furniture = {
  bedroom: "M3 24V8m0 11h34v7M3 12h11v7m0-6h19q4 0 4 6M6 26v-2",
  kitchen: "M7 3h26v24H7zM7 17h26M12 21h16M16 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0M28 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  "living-room": "M6 13V9q0-4 4-4h20q4 0 4 4v4M4 13h6v6h20v-6h6v11H4zM8 24v3m24-3v3M20 5v14",
  bathroom: "M3 14h34M6 14q0 11 8 11h12q8 0 8-11M10 14V7q0-6 6-2l2 2m-6 18-2 2m18-2 2 2",
  outside: "M14 27v-9M5 18l5-8H8l6-8 6 8h-2l5 8zM3 27h34M30 5a4 4 0 1 1 0 8 4 4 0 1 1 0-8",
};
const mapRooms = new Map();
for (const option of roomSelector.options) {
  const tile = document.createElement("button");
  tile.type = "button";
  tile.innerHTML = '<svg aria-hidden="true" viewBox="0 0 40 30"><path d="' +
    furniture[option.value] + '"/></svg>';
  tile.append(option.textContent);
  tile.onclick = () => {
    roomSelector.value = option.value;
    roomSelector.dispatchEvent(new Event("change"));
  };
  document.getElementById("map").append(tile);
  mapRooms.set(option.value, tile);
}
