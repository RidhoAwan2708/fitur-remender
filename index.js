if (Notification.permission !== "granted") {
  Notification.requestPermission();
}

let customReminders = [];

/* DEFAULT REMINDER */
function toggleDefault(type, checkbox) {
  if (!checkbox.checked) return;

  let message = "";
  if (type === "air") message = "Saatnya minum air 💧";
  if (type === "olahraga") message = "Waktunya olahraga 🏃";
  if (type === "tidur") message = "Saatnya tidur 🌙";

  notify(message);
}

/* FORM */
function openForm() {
  document.getElementById("formModal").style.display = "flex";
}

function closeForm() {
  document.getElementById("formModal").style.display = "none";
}

/* ADD CUSTOM REMINDER */
function addReminder() {
  const title = document.getElementById("title").value;
  const time = document.getElementById("time").value;

  if (!title || !time) {
    alert("Lengkapi data reminder");
    return;
  }

  customReminders.push({ title, time, active: true });
  renderCustom();
  closeForm();
}

/* RENDER CUSTOM */
function renderCustom() {
  const list = document.getElementById("alarmList");

  customReminders.forEach(r => {
    const card = document.createElement("div");
    card.className = "alarm-card";

    card.innerHTML = `
      <div>
        <h2>⏰ ${r.title}</h2>
        <span class="time">${r.time}</span>
      </div>
      <label class="switch">
        <input type="checkbox" checked>
        <span class="slider"></span>
      </label>
    `;

    list.appendChild(card);
  });
}

/* CHECK TIME */
setInterval(() => {
  const now = new Date().toTimeString().slice(0,5);
  customReminders.forEach(r => {
    if (r.active && r.time === now) {
      notify(r.title);
    }
  });
}, 1000);

/* NOTIFICATION */
function notify(text) {
  if (Notification.permission === "granted") {
    new Notification("Ayo Sehat", {
      body: text,
      icon: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png"
    });
  }
}
