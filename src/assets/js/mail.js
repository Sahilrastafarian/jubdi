const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Stop the page from refreshing

        // 1. Get the values from the form
        const name = this.name.value;
        const email = this.email.value;
        const message = this.message.value;

        // 2. Construct the email components
        const recipient = "hello@jubdi.com";
        const subject = encodeURIComponent(`Inquiry from ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message}`
        );

        // 3. Open the email client
        window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
}