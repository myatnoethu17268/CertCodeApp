document.getElementById('submitBtn').addEventListener('click', function() {
    const code = document.getElementById('code').value.trim();
    if(code) {
        const url = `https://practicesoftwaretesting.com/product/${code}`;
        window.open(url, '_system'); // Opens URL in device browser
    } else {
        alert('Please enter a certificate code');
    }
});
