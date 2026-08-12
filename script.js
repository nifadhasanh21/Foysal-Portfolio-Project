// Select required elements
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

// Handle contact form submission via FormSubmit API
contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const formData = new FormData(contactForm);

    // Initial feedback state
    formStatus.style.color = "#6366f1";
    formStatus.innerText = "Transmitting message...";

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: formData,
            headers: {
                Accept: "application/json"
            }
        });

        if (response.ok) {
            formStatus.style.color = "#10b981";
            formStatus.innerText = "Thank you! Your message has been sent successfully.";
            contactForm.reset();
        } else {
            formStatus.style.color = "#ef4444";
            formStatus.innerText = "Something went wrong. Please try sending again.";
        }
    } catch (error) {
        formStatus.style.color = "#ef4444";
        formStatus.innerText = "Connection issue detected. Please check your internet connection.";
    }
});