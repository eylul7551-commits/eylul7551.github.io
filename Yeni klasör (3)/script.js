// Romantik efektler ve interaktif özellikler - Mobil optimizasyonlu

document.addEventListener('DOMContentLoaded', function() {
    // Mobil cihaz kontrolü
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    // Yüzen kalp efekti (mobilde daha az)
    if (isMobile) {
        createFloatingHeartsMobile();
    } else {
        createFloatingHearts();
    }
    
    // Tıklama/dokunma efekti
    addClickEffect();
    
    // Mesaj kartlarına efekt
    addMessageCardEffects();
    
    // Fotoğrafa özel efekt
    addPhotoEffect();
    
    // Sayfa yüklenme animasyonu
    addPageLoadAnimation();
    
    // Mobil için özel dokunma efektleri
    if (isMobile) {
        addMobileTouchEffects();
    }
});

// Yüzen kalp oluşturma (masaüstü)
function createFloatingHearts() {
    const heartContainer = document.querySelector('.hearts');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        
        heartContainer.appendChild(heart);
        
        // Kalbi 8 saniye sonra kaldır
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 8000);
    }, 2000);
}

// Mobil için yüzen kalp (daha az kalp, daha uzun aralık)
function createFloatingHeartsMobile() {
    const heartContainer = document.querySelector('.hearts');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 2 + 5) + 's';
        heart.style.opacity = Math.random() * 0.3 + 0.2;
        heart.style.width = '15px';
        heart.style.height = '15px';
        
        heartContainer.appendChild(heart);
        
        // Kalbi 7 saniye sonra kaldır
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 7000);
    }, 4000); // Daha uzun aralık
}

// Tıklama efekti
function addClickEffect() {
    document.addEventListener('click', function(e) {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'fixed';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.fontSize = '2rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.animation = 'floatHeart 2s ease-out forwards';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 2000);
    });
}

// Mesaj kartlarına özel efektler
function addMessageCardEffects() {
    const messageCards = document.querySelectorAll('.message-card');
    
    messageCards.forEach((card, index) => {
        // Kartlara sırayla görünme animasyonu
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.8s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
        
        // Hover efekti
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Fotoğrafa özel efekt
function addPhotoEffect() {
    const photo = document.querySelector('.main-photo');
    const photoContainer = document.querySelector('.photo-container');
    
    if (photo) {
        photo.addEventListener('load', function() {
            this.style.opacity = '0';
            this.style.transform = 'scale(0.8)';
            this.style.transition = 'all 1s ease';
            
            setTimeout(() => {
                this.style.opacity = '1';
                this.style.transform = 'scale(1)';
            }, 500);
        });
        
        // Fotoğrafa tıklama efekti
        photoContainer.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            }, 100);
        });
    }
}

// Sayfa yüklenme animasyonu
function addPageLoadAnimation() {
    const header = document.querySelector('.header');
    const photoSection = document.querySelector('.photo-section');
    const specialMessage = document.querySelector('.special-message');
    
    // Başlık animasyonu
    if (header) {
        header.style.opacity = '0';
        header.style.transform = 'translateY(-50px)';
        
        setTimeout(() => {
            header.style.transition = 'all 1s ease';
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // Fotoğraf bölümü animasyonu
    if (photoSection) {
        photoSection.style.opacity = '0';
        photoSection.style.transform = 'translateX(-50px)';
        
        setTimeout(() => {
            photoSection.style.transition = 'all 1s ease';
            photoSection.style.opacity = '1';
            photoSection.style.transform = 'translateX(0)';
        }, 800);
    }
    
    // Özel mesaj animasyonu
    if (specialMessage) {
        specialMessage.style.opacity = '0';
        specialMessage.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            specialMessage.style.transition = 'all 1s ease';
            specialMessage.style.opacity = '1';
            specialMessage.style.transform = 'translateY(0)';
        }, 1200);
    }
}

// Rastgele romantik mesajlar
const romanticMessages = [
    "💕 Azra, sen benim kalbimin tek sahibisin!",
    "🌟 Sen benim yıldızım, benim her şeyimsin!",
    "💖 Bu aşk sonsuza kadar sürecek!",
    "🌹 Sen olmadan hayatımın hiçbir anlamı yok!",
    "💝 Her gün seni daha çok seviyorum!",
    "✨ Sen benim hayatımın en güzel hediyesisin!",
    "💕 Kalbim sadece senin için çarpıyor!",
    "🌟 Sen benim tek gerçeğimsin!"
];

// Rastgele mesaj gösterme
function showRandomMessage() {
    const randomMessage = romanticMessages[Math.floor(Math.random() * romanticMessages.length)];
    
    // Mesaj balonu oluştur
    const messageBubble = document.createElement('div');
    messageBubble.innerHTML = randomMessage;
    messageBubble.style.position = 'fixed';
    messageBubble.style.top = '20px';
    messageBubble.style.right = '20px';
    messageBubble.style.background = 'linear-gradient(135deg, #ff6b9d, #c44569)';
    messageBubble.style.color = 'white';
    messageBubble.style.padding = '15px 20px';
    messageBubble.style.borderRadius = '25px';
    messageBubble.style.fontSize = '1.1rem';
    messageBubble.style.fontWeight = '500';
    messageBubble.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
    messageBubble.style.zIndex = '9999';
    messageBubble.style.transform = 'translateX(100%)';
    messageBubble.style.transition = 'all 0.5s ease';
    
    document.body.appendChild(messageBubble);
    
    // Animasyon
    setTimeout(() => {
        messageBubble.style.transform = 'translateX(0)';
    }, 100);
    
    // 3 saniye sonra kaldır
    setTimeout(() => {
        messageBubble.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (messageBubble.parentNode) {
                messageBubble.parentNode.removeChild(messageBubble);
            }
        }, 500);
    }, 3000);
}

// Her 10 saniyede bir rastgele mesaj göster
setInterval(showRandomMessage, 10000);

// Klavye tuşlarına basıldığında özel efektler
document.addEventListener('keydown', function(e) {
    // A tuşuna basıldığında kalp yağmuru
    if (e.key.toLowerCase() === 'a') {
        createHeartRain();
    }
    
    // R tuşuna basıldığında rastgele mesaj
    if (e.key.toLowerCase() === 'r') {
        showRandomMessage();
    }
});

// Kalp yağmuru efekti
function createHeartRain() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = '-50px';
            heart.style.fontSize = '2rem';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.style.animation = 'fall 3s linear forwards';
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 3000);
        }, i * 100);
    }
}

// Mobil dokunma efektleri
function addMobileTouchEffects() {
    const messageCards = document.querySelectorAll('.message-card');
    const photoContainer = document.querySelector('.photo-container');
    
    // Mesaj kartlarına dokunma efekti
    messageCards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
            this.style.transition = 'transform 0.1s ease';
        });
        
        card.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
            this.style.transition = 'transform 0.2s ease';
        });
    });
    
    // Fotoğrafa dokunma efekti
    if (photoContainer) {
        photoContainer.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
            this.style.transition = 'transform 0.1s ease';
        });
        
        photoContainer.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
            this.style.transition = 'transform 0.2s ease';
        });
    }
    
    // Kaydırma performansı için
    document.body.style.webkitOverflowScrolling = 'touch';
}

// CSS animasyonu ekle
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        0% {
            transform: translateY(-50px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    /* Mobil için performans optimizasyonu */
    @media (max-width: 768px) {
        .heart {
            will-change: transform;
        }
        
        .message-card,
        .photo-container {
            will-change: transform;
        }
    }
`;
document.head.appendChild(style);
