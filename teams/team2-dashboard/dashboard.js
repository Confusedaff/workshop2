/* teams/team2-dashboard/dashboard.js
   Team 2 — Dashboard feature.
   Only edit files inside teams/team2-dashboard/. */

document.addEventListener("DOMContentLoaded", () => {
  mountCard(
    "slot-dashboard",
    "Team 2",
    "Dashboard",
    `
      <p>Build your dashboard widgets here.</p>
      <button id="dashboard-demo-btn">Try it</button>
    `
  );

  const btn = document.getElementById("dashboard-demo-btn");
  if (btn) {
    btn.addEventListener("click", () => {
      alert("Team 2: dashboard clicked again!");
    });
  }
});
