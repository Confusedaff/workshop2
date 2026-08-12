/* teams/team1-login/login.js
   Team 1 — Login feature.
   Only edit files inside teams/team1-login/. */

document.addEventListener("DOMContentLoaded", () => {
  mountCard(
    "slot-login",
    "Team 1",
    "Login",
    `
      <p>Build your login form here.</p>
      <button id="login-demo-btn">Try it</button>
    `
  );

  const btn = document.getElementById("login-demo-btn");
  if (btn) {
    btn.addEventListener("click", () => {
      alert("Team 1: login finished!");
    });
  }
});
