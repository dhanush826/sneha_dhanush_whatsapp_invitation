const shareButton = document.getElementById("shareButton");
const shareNote = document.getElementById("shareNote");

shareButton.addEventListener("click", async () => {
  const message = "With joy, we invite you to celebrate the engagement of Sneha & Dhanush on 11 March 2027. We would be delighted to have you with us. Please open our invitation: " + window.location.href;

  // Native share opens the phone's share sheet; WhatsApp can be selected there.
  if (navigator.share) {
    try {
      await navigator.share({
        title: "Sneha & Dhanush — Engagement Invitation",
        text: "You're warmly invited to Sneha & Dhanush's engagement on 11 March 2027.",
        url: window.location.href
      });
      shareNote.textContent = "Thank you for sharing our invitation!";
    } catch (error) {
      if (error.name !== "AbortError") shareNote.textContent = "Sharing was not completed. Please try again.";
    }
    return;
  }

  // Desktop fallback: opens WhatsApp Web with the invitation link.
  const whatsappUrl = "https://wa.me/?text=" + encodeURIComponent(message);
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
