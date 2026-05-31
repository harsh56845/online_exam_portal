document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const examId = urlParams.get('id');

    if (!examId) {
        window.location.href = 'dashboard.html';
        return;
    }

    const questionsContainer = document.getElementById('questions-container');
    const examForm = document.getElementById('exam-form');
    const errorMsg = document.getElementById('error-msg');
    const examTitleEl = document.getElementById('exam-title');
    const examNavbarTitleEl = document.getElementById('exam-navbar-title');

    let examTitle = "Exam";

    // 1. Fetch exam details / questions
    try {
        // We can fetch exams first to set the title
        const examsResponse = await fetch('/api/exams', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (examsResponse.ok) {
            const exams = await examsResponse.json();
            const activeExam = exams.find(e => e.id == examId);
            if (activeExam) {
                examTitle = activeExam.title;
                examTitleEl.textContent = examTitle;
                examNavbarTitleEl.textContent = examTitle;
                document.title = `${examTitle} - Online Exam Platform`;
            }
        }

        // Fetch questions
        const response = await fetch(`/api/exams/${examId}/questions`, {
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
            throw new Error('Failed to load exam questions.');
        }

        const questions = await response.json();
        questionsContainer.innerHTML = '';

        if (questions.length === 0) {
            questionsContainer.innerHTML = '<p style="color: var(--text-muted);">No questions in this exam.</p>';
            return;
        }

        questions.forEach((q, index) => {
            const qCard = document.createElement('div');
            qCard.className = 'question-card';
            
            // Build options array dynamically
            const options = [
                { id: 1, text: q.option1 },
                { id: 2, text: q.option2 },
                { id: 3, text: q.option3 },
                { id: 4, text: q.option4 }
            ];

            let optionsHtml = '';
            options.forEach(opt => {
                optionsHtml += `
                    <label class="option" for="q_${q.id}_opt_${opt.id}">
                        <input type="radio" name="question_${q.id}" id="q_${q.id}_opt_${opt.id}" value="${escapeHTML(opt.text)}" required>
                        <span>${escapeHTML(opt.text)}</span>
                    </label>
                `;
            });

            qCard.innerHTML = `
                <h3>Q${index + 1}. ${escapeHTML(q.question)}</h3>
                <div class="options-container">
                    ${optionsHtml}
                </div>
            `;
            questionsContainer.appendChild(qCard);
        });

        // Add selection highlight listeners
        setupOptionHighlighting();

    } catch (error) {
        questionsContainer.innerHTML = `<p style="color: var(--error);">${error.message}</p>`;
    }

    // 2. Handle form submission
    examForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        errorMsg.style.display = 'none';

        // Gather checked values
        const answers = {};
        const formData = new FormData(examForm);

        for (let [key, value] of formData.entries()) {
            if (key.startsWith('question_')) {
                const questionId = key.replace('question_', '');
                answers[questionId] = value;
            }
        }

        try {
            const response = await fetch(`/api/exams/${examId}/submit`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ answers })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Failed to submit answers.');
            }

            // Redirect to results page
            window.location.href = `result.html?score=${data.score}&total=${data.total}&percentage=${data.percentage}`;

        } catch (error) {
            errorMsg.textContent = error.message;
            errorMsg.style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});

// Setup visual highlights on selection change
function setupOptionHighlighting() {
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const name = e.target.name;
            // Unselect all other options for this question
            const sameNameInputs = document.querySelectorAll(`input[name="${name}"]`);
            sameNameInputs.forEach(input => {
                input.closest('.option').classList.remove('selected');
            });
            // Select the clicked option
            if (e.target.checked) {
                e.target.closest('.option').classList.add('selected');
            }
        });
    });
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