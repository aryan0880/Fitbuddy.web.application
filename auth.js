document.addEventListener('DOMContentLoaded', function() {
  // Check if user is logged in
  const isLoggedIn = localStorage.getItem('fitbuddy_user') !== null;
  updateNavigation(isLoggedIn);
  
  // Login form handling
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const rememberMe = document.getElementById('remember-me').checked;
      
      // Simple validation
      if (!email || !password) {
        showError('login-error', 'Please enter both email and password');
        return;
      }
      
      // Check if user exists in localStorage
      const users = JSON.parse(localStorage.getItem('fitbuddy_users') || '[]');
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        // Login successful
        const userData = {
          id: user.id,
          name: user.name,
          email: user.email,
          loggedInAt: new Date().toISOString()
        };
        
        localStorage.setItem('fitbuddy_user', JSON.stringify(userData));
        
        // Redirect to home page
        window.location.href = 'index.html';
      } else {
        showError('login-error', 'Invalid email or password');
      }
    });
  }
  
  // Signup form handling
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const fullname = document.getElementById('fullname').value;
      const email = document.getElementById('signup-email').value;
      const password = document.getElementById('signup-password').value;
      const confirmPassword = document.getElementById('confirm-password').value;
      const termsAccepted = document.getElementById('terms').checked;
      
      // Simple validation
      if (!fullname || !email || !password) {
        showError('signup-error', 'Please fill in all required fields');
        return;
      }
      
      if (password.length < 8) {
        showError('signup-error', 'Password must be at least 8 characters long');
        return;
      }
      
      if (password !== confirmPassword) {
        showError('signup-error', 'Passwords do not match');
        return;
      }
      
      if (!termsAccepted) {
        showError('signup-error', 'You must accept the terms and conditions');
        return;
      }
      
      // Check if email already exists
      const users = JSON.parse(localStorage.getItem('fitbuddy_users') || '[]');
      if (users.some(u => u.email === email)) {
        showError('signup-error', 'Email already registered');
        return;
      }
      
      // Create new user
      const newUser = {
        id: generateUserId(),
        name: fullname,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
      };
      
      // Save user
      users.push(newUser);
      localStorage.setItem('fitbuddy_users', JSON.stringify(users));
      
      // Auto login
      const userData = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        loggedInAt: new Date().toISOString()
      };
      
      localStorage.setItem('fitbuddy_user', JSON.stringify(userData));
      
      // Redirect to home page
      window.location.href = 'index.html';
    });
  }
  
  // Logout handling
  const logoutLink = document.getElementById('logout-link');
  if (logoutLink) {
    logoutLink.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Clear user session
      localStorage.removeItem('fitbuddy_user');
      
      // Update navigation
      updateNavigation(false);
      
      // Redirect to home if not already there
      if (!window.location.href.includes('index.html')) {
        window.location.href = 'index.html';
      }
    });
  }
  
  // Helper functions
  function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = 'block';
    }
  }
  
  function updateNavigation(isLoggedIn) {
    const loggedInElements = document.querySelectorAll('.user-logged-in');
    const notLoggedInElements = document.querySelectorAll('.user-not-logged-in');
    
    loggedInElements.forEach(el => {
      el.style.display = isLoggedIn ? 'block' : 'none';
    });
    
    notLoggedInElements.forEach(el => {
      el.style.display = isLoggedIn ? 'none' : 'block';
    });
    
    // Update profile link with user name if logged in
    if (isLoggedIn) {
      const userData = JSON.parse(localStorage.getItem('fitbuddy_user'));
      const profileLink = document.getElementById('profile-link');
      if (profileLink && userData) {
        profileLink.textContent = userData.name;
      }
    }
  }
  
  function generateUserId() {
    return 'user_' + Math.random().toString(36).substr(2, 9);
  }
});