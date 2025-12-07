function setupProductSearch() {
    const searchForm = document.querySelector('.search-form');

    if (!searchForm) {
        return;
    }

    searchForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const searchInput = this.querySelector('input[type="text"]');
        const searchTerm = searchInput.value.trim().toLowerCase();
        
        if (searchTerm === "") {
            return;
        }

        const isMenuPage = window.location.pathname.includes('thucdon.html');
        
        if (!isMenuPage) {
            window.location.href = `thucdon.html?query=${encodeURIComponent(searchTerm)}`;
            return;
        }
        
        performSearch(searchTerm);
    });
    
    const urlParams = new URLSearchParams(window.location.search);
    const initialQuery = urlParams.get('query');
    
    if (initialQuery) {
        performSearch(initialQuery);
        document.querySelector('.search-form input[type="text"]').value = initialQuery;
        history.replaceState(null, '', window.location.pathname);
    }
}


function performSearch(searchTerm) {
    const menuItems = document.querySelectorAll('.menu-item');

    menuItems.forEach(item => {
        const titleElement = item.querySelector('h4');
        const descriptionElement = item.querySelector('p');
        
        if (!titleElement || !descriptionElement) return;

        const title = titleElement.textContent.toLowerCase();
        const description = descriptionElement.textContent.toLowerCase();
        
        const isMatch = title.includes(searchTerm) || description.includes(searchTerm);

        if (isMatch) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
    
    const resultsContainer = document.querySelector('.menu-grid');
    const visibleItems = Array.from(resultsContainer.children).some(item => item.style.display !== 'none');
    
    if (!visibleItems) {
    }
}


document.addEventListener('DOMContentLoaded', setupProductSearch);

const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const welcomeMessage = document.getElementById('welcome-message');

let originalText = '';
if (welcomeMessage) {
    originalText = welcomeMessage.textContent;
}

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const nameInput = this.querySelector('.form-row input[type="text"]') ? 
                          this.querySelector('.form-row input[type="text"]').value : 
                          "bạn";
        
        const submitButton = this.querySelector('.submit-button-style');
        
        if (submitButton) {
            submitButton.disabled = true;
        }

        setTimeout(() => {
            
            formMessage.textContent = `Cảm ơn ${nameInput}! Yêu cầu của bạn đã được gửi thành công đến Ladyfu. Chúng tôi sẽ phản hồi sớm nhất.`;
            
            this.reset();
            
            if (submitButton) {
                submitButton.disabled = false;
            }

            setTimeout(() => {
                formMessage.textContent = '';
            }, 15000);

        }, 1000);
    });
}

if (welcomeMessage) {
    welcomeMessage.parentElement.addEventListener('mouseenter', () => {
        welcomeMessage.textContent = 'Trải Nghiệm Hương Vị Tinh Tế!';
    });

    welcomeMessage.parentElement.addEventListener('mouseleave', () => {
        welcomeMessage.textContent = originalText;
    });
}