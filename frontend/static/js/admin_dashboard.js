document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    const userJson = localStorage.getItem('user');

    // 1. Client-Side Security Redirect
    if (!token || !userJson) {
        window.location.href = 'login.html';
        return;
    }

    const user = JSON.parse(userJson);
    if (user.role !== 'admin') {
        // Logged-in user is not an admin, kick them back to login page
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'login.html';
        return;
    }

    // 2. Bind Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = 'login.html';
        });
    }

    // Load page data
    await loadResults();
    await loadExamsDropdown();

    // 3. Bind Create Exam form submit
    const createExamForm = document.getElementById('create-exam-form');
    const examError = document.getElementById('exam-alert-error');
    const examSuccess = document.getElementById('exam-alert-success');

    createExamForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        examError.style.display = 'none';
        examSuccess.style.display = 'none';

        const title = document.getElementById('exam-title').value.trim();

        try {
            const response = await fetch('/api/admin/exams', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Failed to create exam.');
            }

            examSuccess.textContent = `Exam "${data.title}" created successfully!`;
            examSuccess.style.display = 'block';
            createExamForm.reset();
            // Refresh exam select dropdown
            await loadExamsDropdown();
        } catch (error) {
            examError.textContent = error.message;
            examError.style.display = 'block';
        }
    });

    // 4. Bind Create Question form submit
    const createQuestionForm = document.getElementById('create-question-form');
    const qError = document.getElementById('question-alert-error');
    const qSuccess = document.getElementById('question-alert-success');

    createQuestionForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        qError.style.display = 'none';
        qSuccess.style.display = 'none';

        const exam_id = parseInt(document.getElementById('exam-select').value);
        const question = document.getElementById('question-text').value.trim();
        const option1 = document.getElementById('option1').value.trim();
        const option2 = document.getElementById('option2').value.trim();
        const option3 = document.getElementById('option3').value.trim();
        const option4 = document.getElementById('option4').value.trim();
        const answer = document.getElementById('correct-answer').value.trim();

        // Validate that answer exactly matches one of the options
        const options = [option1, option2, option3, option4];
        if (!options.includes(answer)) {
            qError.textContent = 'Validation Error: Correct Answer Value must exactly match one of the four options.';
            qError.style.display = 'block';
            return;
        }

        try {
            const response = await fetch('/api/admin/questions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    exam_id,
                    question,
                    option1,
                    option2,
                    option3,
                    option4,
                    answer
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Failed to add question.');
            }

            qSuccess.textContent = 'Question added successfully!';
            qSuccess.style.display = 'block';
            createQuestionForm.reset();
        } catch (error) {
            qError.textContent = error.message;
            qError.style.display = 'block';
        }
    });
});

// Helper: Load student attempts table
async function loadResults() {
    const tbody = document.getElementById('student-results-tbody');
    const errorEl = document.getElementById('results-error');
    const token = localStorage.getItem('token');

    try {
        const response = await fetch('/api/admin/results', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error('Failed to load performance logs.');
        }

        const logs = await response.json();
        tbody.innerHTML = '';

        if (logs.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">No student exam attempts recorded yet.</td></tr>';
            return;
        }

        logs.forEach(log => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${escapeHTML(log.student_name)}</td>
                <td>${escapeHTML(log.student_email)}</td>
                <td>${escapeHTML(log.exam_title)}</td>
                <td style="text-align: right; font-weight: 600; color: var(--primary);">${log.score} points</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        errorEl.textContent = error.message;
        errorEl.style.display = 'block';
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: var(--error);">Error loading records.</td></tr>';
    }
}

// Helper: Load exams list inside drop-down selector
async function loadExamsDropdown() {
    const select = document.getElementById('exam-select');
    if (!select) return;
    const token = localStorage.getItem('token');

    try {
        const response = await fetch('/api/exams', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error('Failed to load exams.');
        }

        const exams = await response.json();
        select.innerHTML = '<option value="" disabled selected>Select an exam</option>';

        if (exams.length === 0) {
            select.innerHTML = '<option value="" disabled>No exams available. Create one first.</option>';
            return;
        }

        exams.forEach(exam => {
            const opt = document.createElement('option');
            opt.value = exam.id;
            opt.textContent = exam.title;
            select.appendChild(opt);
        });
    } catch (error) {
        select.innerHTML = '<option value="" disabled>Error loading exams</option>';
    }
}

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
