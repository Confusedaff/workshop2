/* teams/team3-api/api.js
   Team 3 — API feature.
   Only edit files inside teams/team3-api/. */

document.addEventListener("DOMContentLoaded", () => {
  mountCard(
    "slot-api",
    "Team 3",
    "API",
    `
      <p>Fetch and display some data here.</p>
      <button id="api-demo-btn">Try it</button>
    `
  );

  const btn = document.getElementById("api-demo-btn");
  if (btn) {
    btn.addEventListener("click", () => {
      alert("Team 3: API call triggered!");
    });
  }
});
