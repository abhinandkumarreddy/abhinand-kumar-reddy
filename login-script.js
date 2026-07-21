// Login Form Handler
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const rememberMe = document.querySelector('.remember-me input').checked;

    // Basic validation
    if (!email || !password) {
        showError('Please fill in all fields');
        return;
    }

    if (!isValidEmail(email)) {
        showError('Please enter a valid email address');
        return;
    }

    if (password.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }

    // Show loading state
    const loginBtn = this.querySelector('.login-btn');
    const originalText = loginBtn.textContent;
    loginBtn.textContent = 'Logging in...';
    loginBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        loginUser(email, password, rememberMe, loginBtn, originalText);
    }, 1500);
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Login function (replace with actual API call)
function loginUser(email, password, rememberMe, loginBtn, originalText) {
    try {
        // In a real application, send credentials to backend API
        // Example: fetch('/api/login', { method: 'POST', body: JSON.stringify({email, password}) })
        
        // Store remember me preference
        if (rememberMe) {
            localStorage.setItem('rememberEmail', email);
        } else {
            localStorage.removeItem('rememberEmail');
        }

        // Simulate successful login
        showSuccess('Login successful! Redirecting...');
        
        // Redirect after 1.5 seconds
        setTimeout(() => {
            window.location.href = '/dashboard';
        }, 1500);

    } catch (error) {
        showError('Login failed. Please try again.');
        loginBtn.textContent = originalText;
        loginBtn.disabled = false;
    }
}

// Show error message
function showError(message) {
    alert('Error: ' + message);
    // You can replace this with a better notification system (toast, modal, etc.)
}

// Show success message
function showSuccess(message) {
    alert(message);
    // You can replace this with a better notification system
}

// Load remembered email on page load
window.addEventListener('DOMContentLoaded', function() {
    const rememberEmail = localStorage.getItem('rememberEmail');
    if (rememberEmail) {
        document.getElementById('email').value = rememberEmail;
        document.querySelector('.remember-me input').checked = true;
    }
});

// Social login handlers
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const provider = this.classList.contains('google') ? 'Google' : 'Facebook';
        handleSocialLogin(provider);
    });
});

function handleSocialLogin(provider) {
    // Implement OAuth flow here
    console.log('Logging in with ' + provider);
    // Example: window.location.href = `https://oauth.provider.com/authorize?...`;
    alert('Social login with ' + provider + ' integration coming soon!');
}

// Password visibility toggle (optional enhancement)
function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
}

// Add Enter key support
document.getElementById('password').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('loginForm').dispatchEvent(new Event('submit'));
    }
});
