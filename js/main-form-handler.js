
// --- Contact Form Handling (Google Sheets) ---
const scriptURL = 'https://script.google.com/macros/s/AKfycbzNGwbU9UWvIOjojWKLgndh5O-PSKgao6TSzyHVioHFwkghLikf71yFRHcoVMOLKsSnvg/exec';
const form = document.forms['submit-to-google-sheet'];
const submitButton = form.querySelector('button[type="submit"]');

if (form) {
    form.addEventListener('submit', e => {
        e.preventDefault();
        const originalBtnText = submitButton.innerText;
        submitButton.disabled = true;
        submitButton.innerText = 'Sending...';

        fetch(scriptURL, { method: 'POST', body: new FormData(form) })
            .then(response => {
                alert('Message Sent Successfully!');
                form.reset();
                submitButton.disabled = false;
                submitButton.innerText = originalBtnText;
            })
            .catch(error => {
                console.error('Error!', error.message);
                alert('Something went wrong. Please try again.');
                submitButton.disabled = false;
                submitButton.innerText = originalBtnText;
            });
    });
}
