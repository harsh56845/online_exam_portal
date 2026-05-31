document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    const userJson = localStorage.getItem('user');

    if (!token || !userJson) {
        // Not logged in, redirect to login page
        window.location.href = 'login.html';
        return;
    }

    const user = JSON.parse(userJson);
    
    // Display user profile badge
    const userBadge = document.getElementById('user-badge');
    if (userBadge) {
        userBadge.textContent = `${user.name} (${user.role})`;
    }

    // Bind Logout action
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = 'login.html';
        });
    }

    // Fetch Exams list
    const examGrid = document.getElementById('exam-grid');
    try {
        const response = await fetch('/api/exams', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = 'login.html';
            return;
        }

        if (!response.ok) {
            throw new Error('Failed to load exams.');
        }

        const exams = await response.json();
        examGrid.innerHTML = '';

        if (exams.length === 0) {
            examGrid.innerHTML = '<p style="color: var(--text-muted);">No exams available at the moment.</p>';
            return;
        }

        exams.forEach(exam => {
            const card = document.createElement('div');
            card.className = 'exam-card';
            card.innerHTML = `
                <div class="exam-card-info">
                    <h3>${escapeHTML(exam.title)}</h3>
                    <p>Total Questions: ${exam.question_count}</p>
                </div>
                <button onclick="window.location.href='exam.html?id=${exam.id}'">Start Exam</button>
            `;
            examGrid.appendChild(card);
        });

    } catch (error) {
        examGrid.innerHTML = `<p style="color: var(--error);">${error.message}</p>`;
    }
});

// Helper function to escape HTML special characters for safety
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}