// Simple JS for form submission (placeholder)
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for contacting us! (This is a demo form.)');
            form.reset();
        });
    }
});