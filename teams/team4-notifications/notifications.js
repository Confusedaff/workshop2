/* teams/team4-notifications/notifications.js
   Team 4 — Notifications feature.
   Only edit files inside teams/team4-notifications/. */

document.addEventListener("DOMContentLoaded", () => {
  mountCard(
    "slot-notifications",
    "Team 4",
    "Notifications",
    `
      <p>Build a notification list or toast here.</p>
      <button id="notifications-demo-btn">Try it</button>
    `
  );

  const btn = document.getElementById("notifications-demo-btn");
  if (btn) {
    btn.addEventListener("click", () => {
      alert("Team 4: notification sent!");
    });
  }
});
