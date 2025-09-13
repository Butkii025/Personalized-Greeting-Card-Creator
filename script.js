
        document.addEventListener('DOMContentLoaded', function() {
            const cardType = document.getElementById('card-type');
            const message = document.getElementById('message');
            const imageInput = document.getElementById('image');
            const presentedBy = document.getElementById('presented-by');
            const generateBtn = document.getElementById('generate-btn');
            const downloadBtn = document.getElementById('download-btn');
            const regenerateBtn = document.getElementById('regenerate-btn');
            const formContainer = document.getElementById('form-container');
            const cardPreview = document.getElementById('card-preview');
            const card = document.getElementById('card');
            const cardHeader = document.getElementById('card-header');
            const cardMessage = document.getElementById('card-message');
            const cardFooter = document.getElementById('card-footer');
            const cardImageContainer = document.getElementById('card-image-container');
            
            // Set default messages based on card type

            
            cardType.addEventListener('change', function() {
                switch(cardType.value) {
                    case 'birthday':
                        message.value = 'Wishing you a wonderful birthday filled with joy and happiness!';
                        break;
                    case 'independence':
                        message.value = 'Celebrating the spirit of freedom and independence. Happy Independence Day!';
                        break;
                    case 'party':
                        message.value = 'You\'re invited to a fantastic party! Let\'s make some great memories together.';
                        break;
                    case 'custom':
                        message.value = '';
                        break;
                }
            });

            generateBtn.addEventListener('click', function() {
                // Validate inputs
                if (!message.value.trim()) {
                    alert('Please enter a message for your card.');
                    return;
                }
                
                switch(cardType.value) {
                    case 'birthday':
                        cardHeader.textContent = 'Happy Birthday!';
                        card.className = 'card theme-birthday';
                        break;
                    case 'independence':
                        cardHeader.textContent = 'Happy Independence Day!';
                        card.className = 'card theme-independence';
                        break;
                    case 'party':
                        cardHeader.textContent = 'Party Invitation!';
                        card.className = 'card theme-party';
                        break;
                    case 'custom':
                        cardHeader.textContent = 'Special Greetings!';
                        card.className = 'card theme-custom';
                        break;
                }
                
                cardMessage.textContent = message.value;
        
                if (presentedBy.value.trim()) {
                    cardFooter.textContent = `Presented by: ${presentedBy.value}`;
                } else {
                    cardFooter.textContent = '';
                }
                
                // ..image
                cardImageContainer.innerHTML = '';
                if (imageInput.files && imageInput.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const img = document.createElement('img');
                        img.src = e.target.result;
                        img.className = 'card-image';
                        cardImageContainer.appendChild(img);
                    };
                    reader.readAsDataURL(imageInput.files[0]);
                }
                
                formContainer.classList.add('hidden');
                cardPreview.classList.remove('hidden');
            });
            
            regenerateBtn.addEventListener('click', function() {
                cardPreview.classList.add('hidden');
                formContainer.classList.remove('hidden');
            });
            
            // Download card
            downloadBtn.addEventListener('click', function() {
                alert('In a real application, this would download the card as an image. For security reasons, this functionality is limited in the browser without additional server-side processing.');
                
                // In a real application, I've to use a library like html2canvas to capture the card as an image
                // and then trigger a download. This is a simplified example.
            });
        });
   