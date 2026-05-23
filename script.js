// ===== MAIN SCRIPT =====
// ฟังก์ชันสำหรับการตั้งค่าทั่วไป

// Toggle Settings Panel
function toggleSettings() {
    const panel = document.getElementById('settingsPanel');
    if (panel) {
        panel.classList.toggle('active');
    }
}

// Toggle Dark Mode
function toggleDarkMode() {
    const isDarkMode = document.getElementById('darkMode').checked;
    document.body.classList.toggle('dark-mode', isDarkMode);
    localStorage.setItem('darkMode', isDarkMode);
}

// Change Font Size
function changeFontSize(change) {
    const content = document.querySelector('.reader-content, .reader-main');
    if (content) {
        const currentSize = parseFloat(window.getComputedStyle(content).fontSize);
        const newSize = Math.max(12, Math.min(24, currentSize + change));
        if (content.classList.contains('reader-content')) {
            content.style.fontSize = newSize + 'px';
        } else {
            content.style.fontSize = newSize + 'px';
        }
        localStorage.setItem('fontSize', newSize);
    }
}

// Change Width
function changeWidth(width) {
    const container = document.querySelector('.reader-container');
    if (container) {
        container.style.maxWidth = width === 'narrow' ? '800px' : width === 'wide' ? '1400px' : '1200px';
    }
}

// Set Rating
function setRating(rating) {
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
    localStorage.setItem('novelRating', rating);
}

// Load Settings on Page Load
document.addEventListener('DOMContentLoaded', function() {
    // Load dark mode preference
    const darkModeEnabled = localStorage.getItem('darkMode') === 'true';
    if (darkModeEnabled) {
        document.body.classList.add('dark-mode');
        const darkModeToggle = document.getElementById('darkMode');
        if (darkModeToggle) {
            darkModeToggle.checked = true;
        }
    }

    // Load font size preference
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
        const content = document.querySelector('.reader-content, .reader-main');
        if (content) {
            content.style.fontSize = savedFontSize + 'px';
        }
    }

    // Load rating preference
    const savedRating = localStorage.getItem('novelRating');
    if (savedRating) {
        setRating(parseInt(savedRating));
    }
});

// Keyboard Shortcuts
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') {
        if (typeof prevChapter === 'function') {
            prevChapter();
        }
    } else if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') {
        if (typeof nextChapter === 'function') {
            nextChapter();
        }
    }
});

// Smooth scroll to top
window.addEventListener('scroll', function() {
    const header = document.querySelector('.navbar');
    if (window.scrollY > 10) {
        header.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
    }
});
