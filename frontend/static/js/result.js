document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const score = urlParams.get('score') || '0';
    const total = urlParams.get('total') || '0';
    const percentage = urlParams.get('percentage') || '0';

    const pageTitle = document.getElementById('page-title');
    const scoreText = document.getElementById('score-text');
    const percentageText = document.getElementById('percentage-text');

    if (scoreText) {
        scoreText.textContent = `${score} / ${total}`;
    }

    if (percentageText) {
        percentageText.textContent = `${percentage}%`;
    }

    // Set interactive feedback based on score percentage
    const pct = parseFloat(percentage);
    if (pageTitle) {
        if (pct >= 80) {
            pageTitle.textContent = "Outstanding Performance!";
        } else if (pct >= 50) {
            pageTitle.textContent = "Good Effort!";
        } else {
            pageTitle.textContent = "Keep Practicing!";
        }
    }
});
