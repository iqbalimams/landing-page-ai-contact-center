document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("contactModal");
  const openModalBtn = document.getElementById("openModal");
  const closeBtn = document.querySelector(".close-button");
  const form = modal.querySelector("form");

  // Open the modal when the button is clicked
  openModalBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });

  // Close the modal when the close button is clicked
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Close the modal when the user clicks anywhere outside of it
  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });

  // Handle form submission
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Terima kasih, pesan Anda sudah terkirim!");
    modal.style.display = "none";
    form.reset();
  });
});
