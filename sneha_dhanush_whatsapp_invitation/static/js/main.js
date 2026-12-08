const envelopeButton = document.getElementById("envelopeButton");
const touchPrompt = document.getElementById("touchPrompt");
const openingScreen = document.getElementById("openingScreen");
const invitationContent = document.getElementById("invitationContent");
let opened = false;

function openInvitation() {
  if (opened) return;
  opened = true;
  envelopeButton.classList.add("open");
  touchPrompt.textContent = "OPENING YOUR INVITATION…";
  window.setTimeout(() => {
    openingScreen.classList.add("opened");
  }, 850);
  window.setTimeout(() => {
    openingScreen.hidden = true;
    invitationContent.classList.add("show");
    invitationContent.setAttribute("aria-hidden", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 1450);
}
envelopeButton.addEventListener("click", openInvitation);
touchPrompt.addEventListener("click", openInvitation);
envelopeButton.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openInvitation();
  }
});
