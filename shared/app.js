/* shared/app.js
   Tiny shared helper. Please don't edit this file in your team branch —
   if every team's script follows the same mount pattern, merges stay
   conflict-free. */

/**
 * Renders a basic card into a slot element.
 * @param {string} slotId - id of the <section> to render into (e.g. "slot-login")
 * @param {string} tag - small label shown above the title (e.g. "TEAM 1")
 * @param {string} title - card title
 * @param {string} bodyHtml - inner HTML for the card body
 */
function mountCard(slotId, tag, title, bodyHtml) {
  const slot = document.getElementById(slotId);
  if (!slot) {
    console.error(`No slot found with id "${slotId}". Check index.html.`);
    return;
  }
  slot.innerHTML = `
    <div class="card">
      <span class="tag">${tag}</span>
      <h2>${title}</h2>
      <div class="card-body">${bodyHtml}</div>
    </div>
  `;
}
