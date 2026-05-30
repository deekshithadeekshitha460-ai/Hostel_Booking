const rooms = {
  single: {
    name: "Single Room",
    price: 320,
    available: 6,
    description: "Private bed with shared bathroom and study desk.",
  },
  double: {
    name: "Double Room",
    price: 520,
    available: 4,
    description: "Two beds, shared living space, ideal for roommates.",
  },
  deluxe: {
    name: "Deluxe Room",
    price: 780,
    available: 2,
    description: "Spacious room with private bathroom and wardrobe.",
  },
  suite: {
    name: "Suite",
    price: 980,
    available: 1,
    description: "Premium accommodation with lounge area and balcony.",
  },
};

const roomCards = document.getElementById("room-cards");
const availabilitySummary = document.getElementById("availability-summary");
const roomTypeSelect = document.getElementById("room-type");
const bookingForm = document.getElementById("booking-form");
const summaryStatus = document.getElementById("summary-status");
const summaryRoom = document.getElementById("summary-room");
const summaryPrice = document.getElementById("summary-price");
const summaryAvailable = document.getElementById("summary-available");

function getAvailabilityLabel(count) {
  if (count === 0) return "Full";
  if (count < 3) return "Limited";
  return "Available";
}

function getStatusColor(count) {
  if (count === 0) return "#ef4444";
  if (count < 3) return "#f59e0b";
  return "#22c55e";
}

function renderRoomCards() {
  roomCards.innerHTML = "";
  Object.entries(rooms).forEach(([key, room]) => {
    const card = document.createElement("article");
    card.className = "room-card";
    card.innerHTML = `
      <div class="room-meta">
        <span class="room-tag">${room.name}</span>
        <span class="room-available" style="color: ${getStatusColor(room.available)}; background: rgba(34, 197, 94, 0.12);">
          ${getAvailabilityLabel(room.available)} • ${room.available} left
        </span>
      </div>
      <p>${room.description}</p>
      <p><strong>₨${room.price}</strong> / night</p>
    `;

    roomCards.appendChild(card);
  });
}

function renderRoomOptions() {
  roomTypeSelect.innerHTML = "";
  Object.entries(rooms).forEach(([key, room]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = `${room.name} — ₨${room.price}/night`;
    option.disabled = room.available === 0;
    roomTypeSelect.appendChild(option);
  });
}

function updateSummary(roomKey) {
  if (!roomKey || !rooms[roomKey]) {
    summaryStatus.textContent = "Choose a room to begin";
    summaryRoom.textContent = "—";
    summaryPrice.textContent = "—";
    summaryAvailable.textContent = "—";
    return;
  }

  const room = rooms[roomKey];
  summaryStatus.textContent = room.available > 0 ? "Room is available" : "Not available";
  summaryRoom.textContent = room.name;
  summaryPrice.textContent = `₨${room.price}`;
  summaryAvailable.textContent = `${room.available} room${room.available === 1 ? "" : "s"} left`;
}

function updateAvailabilitySummary() {
  const totalRooms = Object.values(rooms).reduce((sum, room) => sum + room.available, 0);
  const lowStock = Object.values(rooms).filter((room) => room.available > 0 && room.available < 3).length;
  availabilitySummary.textContent = totalRooms > 0
    ? `${totalRooms} rooms available${lowStock > 0 ? ` • ${lowStock} nearly full` : ""}`
    : "Sold out";
}

function initializeBookingForm() {
  renderRoomCards();
  renderRoomOptions();
  updateAvailabilitySummary();
  updateSummary(roomTypeSelect.value || Object.keys(rooms)[0]);

  roomTypeSelect.addEventListener("change", () => {
    updateSummary(roomTypeSelect.value);
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(bookingForm);
    const roomKey = formData.get("roomType");
    const room = rooms[roomKey];

    if (!room) {
      alert("Please select a valid room type.");
      return;
    }

    if (room.available === 0) {
      alert("This room type is not available. Please choose another option.");
      return;
    }

    room.available -= 1;
    renderRoomCards();
    renderRoomOptions();
    updateAvailabilitySummary();
    updateSummary(roomKey);

    const studentName = formData.get("studentName");
    const checkinDate = formData.get("checkinDate");
    const nights = formData.get("nights");

    summaryStatus.textContent = "Booking confirmed";
    summaryStatus.style.color = "var(--success)";

    alert(`Booking confirmed!\n\n${studentName} has reserved a ${room.name} for ${nights} night${nights === "1" ? "" : "s"} from ${checkinDate}.`);
    bookingForm.reset();
    roomTypeSelect.value = roomKey;
    updateSummary(roomKey);
  });
}

window.addEventListener("DOMContentLoaded", initializeBookingForm);
