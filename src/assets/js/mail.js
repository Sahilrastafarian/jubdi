const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = this.name.value;
        const email = this.email.value;
        const message = this.message.value;

        const recipient = "jubdicamps@gmail.com";
        const subject = encodeURIComponent(`Inquiry from ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message}`
        );

        window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
}
