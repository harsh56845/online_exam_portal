document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    const tbody = document.getElementById('leaderboard-tbody');
    const errorMsg = document.getElementById('error-msg');

    try {
        const response = await fetch('/api/results/leaderboard', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = 'login.html';
            return;
        }

        if (!response.ok) {
            throw new Error('Failed to load leaderboard database.');
        }

        const entries = await response.json();
        tbody.innerHTML = '';

        if (entries.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">No attempts logged yet. Be the first to take an exam!</td></tr>';
            return;
        }

        entries.forEach((entry, index) => {
            const tr = document.createElement('tr');
            
            // Assign rank badges or formats
            let rankDisplay = index + 1;
            if (index === 0) rankDisplay = '🥇 1';
            else if (index === 1) rankDisplay = '🥈 2';
            else if (index === 2) rankDisplay = '🥉 3';

            tr.innerHTML = `
                <td style="font-weight: 600;">${rankDisplay}</td>
                <td>${escapeHTML(entry.student_name)}</td>
                <td>${escapeHTML(entry.exam_title)}</td>
                <td style="text-align: right; font-weight: 600; color: var(--primary);">${entry.score}</td>
            `;
            tbody.appendChild(tr);
        });

    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--error);">${error.message}</td></tr>`;
    }
});

function escapeHTML(str) {
    if (!str) return '';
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
