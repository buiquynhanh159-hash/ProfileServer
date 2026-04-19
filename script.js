// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger?.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
});

// Message Form Handling
const messageForm = document.getElementById('messageForm');
const messagesList = document.getElementById('messagesList');

// Load messages from localStorage on page load
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('profileMessages') || '[]');
    displayMessages(messages);
}

function displayMessages(messages) {
    messagesList.innerHTML = '';
    if (messages.length === 0) {
        messagesList.innerHTML = '<p style="text-align: center; opacity: 0.7;">Chưa có tin nhắn nào</p>';
        return;
    }
    
    messages.reverse().forEach(msg => {
        const msgElement = document.createElement('div');
        msgElement.className = 'message-item';
        const date = new Date(msg.timestamp).toLocaleString('vi-VN');
        msgElement.innerHTML = `
            <strong>${msg.name}</strong>
            <p>${msg.text}</p>
            <small>${msg.email}</small>
            <small style="display: block; margin-top: 0.5rem;">${date}</small>
        `;
        messagesList.appendChild(msgElement);
    });
}

messageForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('senderName').value;
    const email = document.getElementById('senderEmail').value;
    const text = document.getElementById('messageText').value;
    
    const newMessage = {
        name,
        email,
        text,
        timestamp: new Date().toISOString()
    };
    
    // Save to localStorage
    const messages = JSON.parse(localStorage.getItem('profileMessages') || '[]');
    messages.push(newMessage);
    localStorage.setItem('profileMessages', JSON.stringify(messages));
    
    // Display message
    displayMessages(messages);
    
    // Reset form
    messageForm.reset();
    
    // Optional: Send to Telegram or server
    try {
        await fetch('/send-message', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newMessage)
        }).catch(() => {
            // Server not available, but message is saved locally
            console.log('Message saved locally');
        });
    } catch (error) {
        console.log('Error sending to server:', error);
    }
    
    // Show success message
    const btn = messageForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = '✓ Gửi thành công!';
    setTimeout(() => {
        btn.textContent = originalText;
    }, 2000);
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            // Close hamburger menu if open
            if (navMenu.style.display === 'flex') {
                navMenu.style.display = 'none';
            }
        }
    });
});

// Particle effect for buttons
function createParticles(button) {
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
        particle.style.borderRadius = '50%';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        document.body.appendChild(particle);
        
        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * 150 + 50;
        const duration = Math.random() * 800 + 400;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`, opacity: 0 }
        ], {
            duration: duration,
            easing: 'ease-out'
        });
        
        setTimeout(() => particle.remove(), duration);
    }
}

// Add particle effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (e.target === btn) {
            createParticles(btn);
        }
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadMessages();
    
    // Add scroll animation for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.portfolio-card, .skill-card, .stat-box').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Download CV button
document.querySelectorAll('.btn-secondary').forEach(btn => {
    if (btn.textContent.includes('Download')) {
        btn.addEventListener('click', () => {
            // Create a simple CV or open download link
            alert('CV sẽ được chuẩn bị sớm!');
        });
    }
});
