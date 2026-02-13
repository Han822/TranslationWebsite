function validateForm() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    
    if (name.trim() == "") {
        alert("Please enter your name");
        return false;
    }
    
    if (email.trim() == "") {
        alert("Please enter your email");
        return false;
    }
    
    if (message.trim() == "") {
        alert("Please enter your message");
        return false;
    }
    
    return true;
}
  
    function translateText() {
        const originalText = document.getElementById('originalText').value;
        const languageFrom = document.getElementById('languageFrom').value;
        const languageTo = document.getElementById('languageTo').value;
        let translatedText = '';
    
        // Simple translation logic (you can expand this)
        if (languageFrom === 'en' && languageTo === 'ar') {
            translatedText = originalText.replace(/hello/g, 'مرحبا').replace(/world/g, 'عالم'); // Example translations
        } else if (languageFrom === 'ar' && languageTo === 'en') {
            translatedText = originalText.replace(/مرحبا/g, 'hello').replace(/عالم/g, 'world'); // Example translations
        } else {
            translatedText = originalText; // Default to original text if no translation available
        }
    
        document.getElementById('translatedText').value = translatedText;
    }

    function updatePrice() {
        const serviceSelect = document.getElementById('service');
        const quantityInput = document.getElementById('quantity');
        const totalPriceSpan = document.getElementById('total-price');

        const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
        const price = selectedOption ? parseFloat(selectedOption.getAttribute('data-price')) : 0;
        const quantity = parseInt(quantityInput.value) || 0;

        const totalPrice = price * quantity;
        totalPriceSpan.textContent = totalPrice.toFixed(2);
    }
    document.addEventListener('DOMContentLoaded', function() {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        const modal = document.getElementById('myModal');
        const closeModal = document.getElementsByClassName('close')[0];
        const toggleLink = document.getElementById('toggleLink');
        const toggleLink2 = document.getElementById('toggleLink2');

        toggleLink.addEventListener('click', function(event) {
            event.preventDefault();
            loginForm.style.display = 'none';
            signupForm.style.display = 'block';
        });

        toggleLink2.addEventListener('click', function(event) {
            event.preventDefault();
            signupForm.style.display = 'none';
            loginForm.style.display = 'block';
        });

        // Handle form submission
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            modal.style.display = 'block';
            loginForm.reset();
        });

        signupForm.addEventListener('submit', function(event) {
            event.preventDefault();
            modal.style.display = 'block';
            signupForm.reset();
        });

        closeModal.onclick = function() {
            modal.style.display = 'none';
        }

        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        }
    });



   