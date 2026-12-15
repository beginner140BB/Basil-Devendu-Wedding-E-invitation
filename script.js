const weddingDate = new Date("2027-01-24T00:00:00");
const fields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};
function updateCountdown() {
  const now = new Date();
  let diff = weddingDate.getTime() - now.getTime();
  if (diff <= 0) {
    Object.values(fields).forEach(el => el.textContent = "00");
    document.querySelector(".countdown-inner h2").innerHTML = "Today is the <em>day!</em>";
    return;
  }
  const days = Math.floor(diff / 86400000);
  diff %= 86400000;
  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;
  const minutes = Math.floor(diff / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  fields.days.textContent = String(days).padStart(2, "0");
  fields.hours.textContent = String(hours).padStart(2, "0");
  fields.minutes.textContent = String(minutes).padStart(2, "0");
  fields.seconds.textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

const music = document.getElementById("weddingMusic");

const openInvitation = document.getElementById("openInvitation");
const welcomeScreen = document.getElementById("welcomeScreen");

openInvitation.addEventListener("click", async () => {

  welcomeScreen.classList.add("closed");

  try {
    await music.play();

    musicLabel.textContent = "Pause music";
    musicToggle.setAttribute("aria-pressed", "true");

  } catch (error) {
    musicLabel.textContent = "Play music";
  }

});

const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Pause music";
      musicToggle.setAttribute("aria-pressed", "true");
    } catch (error) {
      alert("Add your MP3 file as music/wedding-music.mp3, then try again.");
    }
  } else {
    music.pause();
    musicLabel.textContent = "Play music";
    musicToggle.setAttribute("aria-pressed", "false");
  }
});

document.getElementById("calendarButton").addEventListener("click", () => {
  const event = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Basil and Devendu//Wedding//EN",
    "BEGIN:VEVENT", "UID:basil-devendu-wedding-20270124@example.com",
    "DTSTAMP:20261215T000000Z", "DTSTART;VALUE=DATE:20270124",
    "DTEND;VALUE=DATE:20270125", "SUMMARY:Wedding Celebration - Basil Baby and Devendu Rajan",
    "LOCATION:Kaveri Elephant Park", "DESCRIPTION:Join Basil Baby and Devendu Rajan for their wedding celebration.",
    "END:VEVENT", "END:VCALENDAR"
  ].join("\\r\\n");
  const blob = new Blob([event], {type: "text/calendar;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Basil-Devendu-Wedding.ics";
  link.click();
  URL.revokeObjectURL(url);
});
