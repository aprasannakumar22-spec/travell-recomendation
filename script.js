document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! Our travel experts will get back to you soon.');
    this.reset();
});