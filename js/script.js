const formulaire = document.querySelector("#contact-form");
const messageConfirmation = document.querySelector("#form-message");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();
  messageConfirmation.textContent = "Merci pour ton message ! Le formulaire est prêt, mais aucun envoi n’est configuré.";
  formulaire.reset();
});
