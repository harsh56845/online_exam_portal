document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const errorMsg = document.getElementById('error-msg');
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');
    
    const studentTabBtn = document.getElementById('student-tab-btn');
    const adminTabBtn = document.getElementById('admin-tab-btn');
    const registerLinkContainer = document.querySelector('.text-center.mt-4');

    let currentMode = 'student'; // 'student' or 'admin'

    // Tab switcher events
    if (studentTabBtn && adminTabBtn) {
        studentTabBtn.addEventListener('click', () => {
            currentMode = 'student';
            studentTabBtn.classList.add('active');
            adminTabBtn.classList.remove('active');
            pageTitle.textContent = 'Student Login';
            pageSubtitle.textContent = 'Access your dashboard and view available exams';
            if (registerLinkContainer) registerLinkContainer.style.display = 'block';
            errorMsg.style.display = 'none';
        });

        adminTabBtn.addEventListener('click', () => {
            currentMode = 'admin';
            adminTabBtn.classList.add('active');
            studentTabBtn.classList.remove('active');
            pageTitle.textContent = 'Admin Login';
            pageSubtitle.textContent = 'Manage exams, questions, and view student progress';
            if (registerLinkContainer) registerLinkContainer.style.display = 'none';
            errorMsg.style.display = 'none';
        });
    }

    // Login Form Submit handler
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        errorMsg.style.display = 'none';
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Login failed. Please try again.');
            }

            // Save auth data to localStorage
            localStorage.setItem('token', data.access_token);
            localStorage.setItem('user', JSON.stringify(data.user));

            // Redirect based on user role
            if (data.user.role === 'admin') {
                window.location.href = 'admin_dashboard.html';
            } else {
                if (currentMode === 'admin') {
                    // Admin tab was active but user is a student
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    throw new Error('Access Denied: Student accounts cannot access the Admin Portal.');
                }
                window.location.href = 'dashboard.html';
            }
        } catch (error) {
            errorMsg.textContent = error.message;
            errorMsg.style.display = 'block';
        }
    });
});