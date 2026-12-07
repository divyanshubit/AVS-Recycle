// AVS Recycle Direct Background Formspree Submission

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('rfqForm');
  const successBox = document.getElementById('rfqSuccess');
  const submitBtn = document.getElementById('submitBtn');
  const btnText = document.getElementById('btnText');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Disable button & show spinner
    submitBtn.disabled = true;
    submitBtn.classList.add('opacity-75', 'cursor-not-allowed');
    btnText.textContent = "Submitting Inquiry...";

    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        // Hide form and display success panel
        form.classList.add('hidden');
        successBox.classList.remove('hidden');
      } else {
        alert("Submission failed. Please check the fields and try again.");
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
        btnText.textContent = "Submit Quotation Request";
      }
    } catch (error) {
      alert("Network error. Please check your internet connection.");
      submitBtn.disabled = false;
      submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
      btnText.textContent = "Submit Quotation Request";
    }
  });
});

// Helper for card buttons to auto-select product in dropdown
function selectProduct(productName) {
  const selectElem = document.getElementById('productSelect');
  if (selectElem) {
    selectElem.value = productName;
  }
  document.getElementById('rfq').scrollIntoView({ behavior: 'smooth' });
}
