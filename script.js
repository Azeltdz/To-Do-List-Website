// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-auth.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyC9PQuUQRK2cALgchJq5zT-I7t6GY0RkJA",
    authDomain: "log-in-to-do-list.firebaseapp.com",
    projectId: "log-in-to-do-list",
    storageBucket: "log-in-to-do-list.firebasestorage.app",
    messagingSenderId: "597460552890",
    appId: "1:597460552890:web:ab6c529a020321c6bb8683"
};

// Initialize Firebase
let auth;

try {
    firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    console.log('Firebase initialized successfully');
} catch (error) {
    console.error('Firebase initialization error:', error);
}

// Show message function
function showMessage(elementId, message, type) {
    const messageEl = document.getElementById(elementId);
    if (messageEl) {
        messageEl.textContent = message;
        messageEl.className = `message ${type}`;
        messageEl.style.display = 'block';
    }
}

// Show section function
function showSection(section) {
    document.getElementById('login-section').classList.remove('active');
    document.getElementById('signup-section').classList.remove('active');
    document.getElementById('welcome-section').classList.remove('active');
    
    document.getElementById('login-message').style.display = 'none';
    document.getElementById('signup-message').style.display = 'none';
    
    if (section === 'login') {
        document.getElementById('login-section').classList.add('active');
    } else if (section === 'signup') {
        document.getElementById('signup-section').classList.add('active');
    } else if (section === 'welcome') {
        document.getElementById('welcome-section').classList.add('active');
    }
}

// Toggle password visibility
function togglePassword(inputId, iconId) {
    const passwordInput = document.getElementById(inputId);
    const eyeIcon = document.getElementById(iconId);
    
    if (passwordInput && eyeIcon) {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            eyeIcon.innerHTML = '<path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>';
        } else {
            passwordInput.type = 'password';
            eyeIcon.innerHTML = '<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>';
        }
    }
}

// Check auth state
if (auth) {
    auth.onAuthStateChanged(function(user) {
        if (user) {
            document.getElementById('user-email').textContent = user.email;
            showSection('welcome');
        }
    });
}

// Login handler
document.getElementById('login-btn').addEventListener('click', function() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const loginBtn = document.getElementById('login-btn');

    if (!email || !password) {
        showMessage('login-message', 'Please fill in all fields!', 'error');
        return;
    }

    if (!auth) {
        showMessage('login-message', 'Firebase not configured', 'error');
        return;
    }

    loginBtn.disabled = true;
    loginBtn.textContent = 'Logging in...';

    auth.signInWithEmailAndPassword(email, password)
        .then(function(userCredential) {
            showMessage('login-message', 'Login successful!', 'success');
            setTimeout(function() {
                document.getElementById('user-email').textContent = userCredential.user.email;
                window.location.href = "list.html";
            }, 2000);
        })
        .catch(function(error) {
            let errorMessage = 'Login failed. Please try again.';
            if (error.code === 'auth/invalid-credential' || error.code === 'auth/invalid-email') {
                errorMessage = 'Invalid email or password.';
            } else if (error.code === 'auth/user-not-found') {
                errorMessage = 'No account found with this email.';
            } else if (error.code === 'auth/wrong-password') {
                errorMessage = 'Incorrect password.';
            } else if (error.code === 'auth/too-many-requests') {
                errorMessage = 'Too many attempts. Try again later.';
            }
            showMessage('login-message', errorMessage, 'error');
        })
        .finally(function() {
            loginBtn.disabled = false;
            loginBtn.textContent = 'Login';
        });
});

// Signup handler
document.getElementById('signup-btn').addEventListener('click', function() {
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const signupBtn = document.getElementById('signup-btn');

    if (!email || !password) {
        showMessage('signup-message', 'Please fill in all fields', 'error');
        return;
    }

    if (password.length < 6) {
        showMessage('signup-message', 'Password must be at least 6 characters', 'error');
        return;
    }

    if (!auth) {
        showMessage('signup-message', 'Firebase not configured', 'error');
        return;
    }

    signupBtn.disabled = true;
    signupBtn.textContent = 'Creating Account...';

    auth.createUserWithEmailAndPassword(email, password)
        .then(function(userCredential) {
            showMessage('signup-message', 'Account created successfully!', 'success');
            setTimeout(function() {
                document.getElementById('user-email').textContent = userCredential.user.email;
                showSection('welcome');
            }, 1500);
        })
        .catch(function(error) {
            let errorMessage = 'Signup failed. Please try again.';
            if (error.code === 'auth/email-already-in-use') {
                errorMessage = 'This email is already registered.';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Invalid email address.';
            } else if (error.code === 'auth/weak-password') {
                errorMessage = 'Password is too weak.';
            }
            showMessage('signup-message', errorMessage, 'error');
        })
        .finally(function() {
            signupBtn.disabled = false;
            signupBtn.textContent = 'Create Account';
        });
});

// Logout handler
document.getElementById('logout-btn').addEventListener('click', function() {
    if (!auth) return;
    
    auth.signOut()
        .then(function() {
            document.getElementById('login-email').value = '';
            document.getElementById('login-password').value = '';
            showSection('login');
            showMessage('login-message', 'Logged out successfully', 'success');
        })
        .catch(function(error) {
            console.error('Logout error:', error);
        });
});

// Show signup section
document.getElementById('show-signup-btn').addEventListener('click', function() {
    showSection('signup');
});

// Back to login
document.getElementById('back-to-login').addEventListener('click', function() {
    showSection('login');
});

// Eye toggle buttons
document.querySelectorAll('.eye-toggle').forEach(function(button) {
    button.addEventListener('click', function() {
        const inputId = button.getAttribute('data-input');
        const iconId = button.getAttribute('data-icon');
        togglePassword(inputId, iconId);
    });
});