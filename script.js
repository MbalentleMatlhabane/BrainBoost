//  QuizGame class
class QuizGame {
  constructor(container, status) {
    this.container = container;
    this.status = status;
    this.questions = [
      {
        q: "Which is NOT a usability goal?",
        options: ["Efficiency", "Memorability", "Decoration", "Effectiveness"],
        answer: 2,
        explanation: "Decoration is not a usability goal. Usability goals focus on practical aspects of interface use."
      },
      {
        q: "What does WCAG mainly address?",
        options: ["Security", "Accessibility", "Performance", "SEO"],
        answer: 1,
        explanation: "WCAG (Web Content Accessibility Guidelines) focuses on making web content accessible to people with disabilities."
      },
      {
        q: "Which is a form of feedback?",
        options: ["Hidden icon", "Progress bar", "Random color", "Silent fail"],
        answer: 1,
        explanation: "Progress bars provide visual feedback about the status of an ongoing process."
      },
      {
        q: "What principle ensures similar elements behave similarly?",
        options: ["Visibility", "Consistency", "Affordance", "Constraints"],
        answer: 1,
        explanation: "Consistency ensures that similar interface elements have similar behavior and appearance."
      },
      {
        q: "Which interaction type involves direct manipulation of objects?",
        options: ["Instructing", "Conversing", "Manipulating", "Exploring"],
        answer: 2,
        explanation: "Manipulating involves directly interacting with and controlling interface objects."
      }
    ];
    this.index = 0;
    this.score = 0;
    this.userAnswers = [];
  }

  start() {
    this.index = 0;
    this.score = 0;
    this.userAnswers = [];
    this.renderQuestion();
    this.updateStatus();
  }

  renderQuestion() {
    if (this.index >= this.questions.length) {
      this.finish();
      return;
    }

    const current = this.questions[this.index];
    this.container.innerHTML = "";

    const qEl = document.createElement("p");
    qEl.textContent = `Q${this.index + 1}. ${current.q}`;
    qEl.classList.add("question");

    const opts = document.createElement("div");
    opts.classList.add("options");

    current.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.classList.add("opt");
      btn.addEventListener("click", () => this.answer(i));
      opts.appendChild(btn);
    });

    this.container.appendChild(qEl);
    this.container.appendChild(opts);
    this.updateStatus();
  }

  updateStatus() {
    this.status.textContent = `Question ${this.index + 1} of ${this.questions.length} | Score: ${this.score}`;
  }

  answer(choice) {
    this.userAnswers.push({
      question: this.questions[this.index].q,
      userChoice: this.questions[this.index].options[choice],
      correctChoice: this.questions[this.index].options[this.questions[this.index].answer],
      isCorrect: choice === this.questions[this.index].answer,
      explanation: this.questions[this.index].explanation
    });

    if (choice === this.questions[this.index].answer) {
      this.score++;
    }
    
    this.index++;
    this.renderQuestion();
  }

  finish() {
    const percentage = Math.round((this.score / this.questions.length) * 100);
    let message = "";
    
    if (percentage >= 80) {
      message = "Excellent work! You have a strong understanding of HCI principles.";
    } else if (percentage >= 60) {
      message = "Good job! You understand the basics but could use some review.";
    } else {
      message = "Keep practicing! Review the tutorials to strengthen your knowledge.";
    }
    
    this.container.innerHTML = `
      <div class="quiz-results">
        <h3>Quiz Complete!</h3>
        <p><strong>Your Score:</strong> ${this.score} / ${this.questions.length} (${percentage}%)</p>
        <p>${message}</p>
        <button id="reviewBtn" class="btn btn--secondary">Review Answers</button>
      </div>
    `;
    
    document.getElementById("reviewBtn").addEventListener("click", () => this.showReview());
    
    this.status.textContent = "Quiz complete. Click 'Review Answers' to see explanations.";
  }

  showReview() {
    let reviewHTML = `<h3>Answer Review</h3>`;
    
    this.userAnswers.forEach((answer, index) => {
      const icon = answer.isCorrect ? "✅" : "❌";
      reviewHTML += `
        <div class="review-item ${answer.isCorrect ? 'correct' : 'incorrect'}">
          <p><strong>Q${index + 1}:</strong> ${answer.question}</p>
          <p>Your answer: ${answer.userChoice} ${icon}</p>
          ${!answer.isCorrect ? `<p>Correct answer: ${answer.correctChoice}</p>` : ''}
          <p><em>${answer.explanation}</em></p>
        </div>
      `;
    });
    
    this.container.innerHTML = reviewHTML;
    this.status.textContent = "Reviewing answers. Click 'Reset' to try again.";
  }
}

// Enhanced Community functionality
class CommunityManager {
  constructor() {
    this.posts = JSON.parse(localStorage.getItem('brainboost_posts')) || [
      { id: 1, text: "Study tip: Use the Pomodoro technique - 25 mins focus, 5 mins break!", time: "2 days ago" },
      { id: 2, text: "Anyone have good resources for database normalization?", time: "1 day ago" },
      { id: 3, text: "The matching game really helped me understand design principles!", time: "5 hours ago" }
    ];
    this.nextId = this.posts.length > 0 ? Math.max(...this.posts.map(p => p.id)) + 1 : 4;
  }

  init() {
    this.renderPosts();
    
    const postForm = document.getElementById('postForm');
    if (postForm) {
      postForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.addPost();
      });
    }
  }

  addPost() {
    const textarea = document.getElementById('tipText');
    const text = textarea.value.trim();
    
    if (text) {
      const newPost = {
        id: this.nextId++,
        text: text,
        time: "Just now"
      };
      
      this.posts.unshift(newPost);
      this.savePosts();
      this.renderPosts();
      textarea.value = "";
      
      // Announce for screen readers
      const status = document.createElement('div');
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      status.textContent = "Post added to community feed";
      document.body.appendChild(status);
      setTimeout(() => status.remove(), 3000);
    }
  }

  renderPosts() {
    const feed = document.getElementById('feed');
    if (!feed) return;
    
    feed.innerHTML = '';
    
    this.posts.forEach(post => {
      const li = document.createElement('li');
      li.innerHTML = `
        <p>${post.text}</p>
        <small class="muted">Posted ${post.time}</small>
      `;
      feed.appendChild(li);
    });
  }

  savePosts() {
    localStorage.setItem('brainboost_posts', JSON.stringify(this.posts));
  }
}

// Enhanced Mood System
class MoodSystem {
  constructor() {
    this.messages = {
      focused: "Great! Let's make the most of this focused energy.",
      stressed: "Take a deep breath. Try a quick game to reset your mind.",
      curious: "Perfect mindset for learning! Explore something new.",
      tired: "Short study sessions work best when you're tired. Try the 15-minute challenge."
    };
    
    this.suggestions = {
      focused: "Tackle difficult topics now while you're at your best.",
      stressed: "The matching game is a low-pressure way to learn.",
      curious: "Browse the tutorials to satisfy your curiosity.",
      tired: "Quick quiz sessions work well when energy is low."
    };
  }

  init() {
    const moodSelect = document.getElementById('moodSelect');
    const moodMessage = document.getElementById('moodMessage');
    
    if (moodSelect && moodMessage) {
      // Set initial message
      this.updateMoodMessage(moodSelect.value, moodMessage);
      
      // Update on change
      moodSelect.addEventListener('change', (e) => {
        this.updateMoodMessage(e.target.value, moodMessage);
      });
    }
  }

  updateMoodMessage(mood, element) {
    if (this.messages[mood]) {
      element.textContent = `${this.messages[mood]} ${this.suggestions[mood]}`;
      element.setAttribute('aria-live', 'polite');
    }
  }
}

// Enhanced Accessibility Features
class AccessibilityManager {
  constructor() {
    this.init();
  }

  init() {
    // High contrast toggle
    const contrastToggle = document.getElementById('contrastToggle');
    if (contrastToggle) {
      contrastToggle.addEventListener('change', (e) => {
        document.body.classList.toggle('theme--hc', e.target.checked);
        
        // Announce change for screen readers
        const status = document.createElement('div');
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        status.textContent = `High contrast mode ${e.target.checked ? 'enabled' : 'disabled'}`;
        document.body.appendChild(status);
        setTimeout(() => status.remove(), 3000);
      });
    }

    // Initialize reduced motion support
    this.handleReducedMotion();
  }

  handleReducedMotion() {
    // Check if user prefers reduced motion
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (reducedMotionQuery.matches) {
      document.documentElement.style.setProperty('--animation-duration', '0.01s');
    }
    
    // Listen for changes in preference
    reducedMotionQuery.addEventListener('change', (e) => {
      if (e.matches) {
        document.documentElement.style.setProperty('--animation-duration', '0.01s');
      } else {
        document.documentElement.style.removeProperty('--animation-duration');
      }
    });
  }
}

// Resource Manager for save functionality
class ResourceManager {
  constructor() {
    this.savedResources = JSON.parse(localStorage.getItem('saved_resources')) || [];
  }

  init() {
    // Add save functionality to resource buttons
    document.querySelectorAll('[data-action="save"]').forEach(button => {
      button.addEventListener('click', (e) => {
        this.toggleSave(e.target);
      });
    });

    // Update button states based on saved status
    this.updateSaveButtons();
  }

  toggleSave(button) {
    const card = button.closest('.card');
    const title = card.querySelector('h3').textContent;
    
    if (this.isSaved(title)) {
      // Remove from saved
      this.savedResources = this.savedResources.filter(r => r !== title);
      button.textContent = 'Save';
      this.showNotification(`"${title}" removed from saved resources`);
    } else {
      // Add to saved
      this.savedResources.push(title);
      button.textContent = 'Saved ✓';
      this.showNotification(`"${title}" added to saved resources`);
    }
    
    this.saveToStorage();
  }

  isSaved(title) {
    return this.savedResources.includes(title);
  }

  updateSaveButtons() {
    document.querySelectorAll('[data-action="save"]').forEach(button => {
      const card = button.closest('.card');
      const title = card.querySelector('h3').textContent;
      
      if (this.isSaved(title)) {
        button.textContent = 'Saved ✓';
      } else {
        button.textContent = 'Save';
      }
    });
  }

  saveToStorage() {
    localStorage.setItem('saved_resources', JSON.stringify(this.savedResources));
  }

  showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: var(--brand);
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      z-index: 1000;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }
}

// Main initialization
document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  document.querySelectorAll('#year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Initialize quiz if on games page
  const quizContainer = document.getElementById('quizContainer');
  const quizStatus = document.getElementById('quizStatus');
  const startBtn = document.getElementById('startQuizBtn');
  const resetBtn = document.getElementById('resetQuizBtn');

  if (quizContainer && startBtn && resetBtn) {
    const quiz = new QuizGame(quizContainer, quizStatus);

    startBtn.addEventListener('click', () => {
      quiz.start();
      resetBtn.disabled = false;
      startBtn.disabled = true;
    });

    resetBtn.addEventListener('click', () => {
      quiz.start();
      startBtn.disabled = false;
    });
  }

  // Initialize drag and drop
  initDragDrop();
  
  // Initialize community features
  const communityManager = new CommunityManager();
  communityManager.init();
  
  // Initialize mood system
  const moodSystem = new MoodSystem();
  moodSystem.init();
  
  // Initialize accessibility features
  const accessibilityManager = new AccessibilityManager();
  
  // Initialize resource manager
  const resourceManager = new ResourceManager();
  resourceManager.init();
});

// Enhanced Drag and Drop with better feedback
function initDragDrop() {
  const leftCol = document.querySelector(".dnd__col--left");
  const rightCol = document.querySelector(".dnd__col--right");
  const pills = document.querySelectorAll(".pill");
  const drops = document.querySelectorAll(".drop");
  const status = document.getElementById("dndStatus");
  const resetBtn = document.getElementById("resetDndBtn");

  let kbDrag = null;
  let completedMatches = 0;
  const totalMatches = drops.length;

  function announce(msg) {
    if (status) {
      status.textContent = msg;
      status.setAttribute('aria-live', 'assertive');
      
      // Clear after delay for sequential announcements
      setTimeout(() => {
        status.removeAttribute('aria-live');
      }, 1000);
    }
  }

  function checkCompletion() {
    if (completedMatches === totalMatches) {
      announce("🎉 All matches correct! Well done!");
      if (resetBtn) resetBtn.focus();
    }
  }

  pills.forEach(pill => {
    // Mouse drag
    pill.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", pill.dataset.key);
      pill.style.opacity = "0.4";
    });

    pill.addEventListener("dragend", () => {
      pills.forEach(p => p.style.opacity = "1");
    });

    // Keyboard pick up
    pill.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        kbDrag = pill;
        pill.setAttribute('aria-grabbed', 'true');
        announce(`Picked up ${pill.textContent}. Use arrow keys to navigate targets, then Enter to drop.`);
        e.preventDefault();
      }
    });
  });

  drops.forEach(drop => {
    // Allow drop
    drop.addEventListener("dragover", e => e.preventDefault());

    drop.addEventListener("drop", e => {
      const key = e.dataTransfer.getData("text/plain");
      handleDrop(drop, key);
    });

    // Keyboard navigation and drop
    drop.addEventListener("keydown", e => {
      if ((e.key === "Enter" || e.key === " ") && kbDrag) {
        handleDrop(drop, kbDrag.dataset.key);
        kbDrag.setAttribute('aria-grabbed', 'false');
        kbDrag = null;
      }
    });
  });

  function handleDrop(target, key) {
    const expected = target.dataset.accept;
    
    // Find the pill that was dragged
    const draggedPill = Array.from(pills).find(pill => pill.dataset.key === key);
    
    if (key === expected) {
      target.classList.remove("drop--bad");
      target.classList.add("drop--ok");
      
      // Move pill visually to the drop zone
      if (draggedPill) {
        draggedPill.style.visibility = "hidden";
      }
      
      completedMatches++;
      announce("✅ Correct! " + getEncouragement());
      checkCompletion();
    } else {
      target.classList.remove("drop--ok");
      target.classList.add("drop--bad");
      announce("❌ Not quite right. Try again!");
    }
  }

  function getEncouragement() {
    const encouragements = [
      "You're getting it!",
      "Great matching!",
      "Well done!",
      "Perfect match!",
      "You understand this well!"
    ];
    return encouragements[Math.floor(Math.random() * encouragements.length)];
  }

  // Reset / Play Again
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      drops.forEach(drop => {
        drop.classList.remove("drop--ok", "drop--bad");
      });

      pills.forEach(pill => {
        pill.style.visibility = "visible";
        pill.style.opacity = "1";
        leftCol.appendChild(pill);
      });

      completedMatches = 0;
      announce("🔄 Game reset! Try again.");
      
      // Focus first pill for keyboard users
      if (pills.length > 0) {
        pills[0].focus();
      }
    });
  }

  // Keyboard navigation between pills
  document.addEventListener('keydown', (e) => {
    if (e.key.startsWith('Arrow') && kbDrag) {
      e.preventDefault();
      // Implementation for arrow key navigation between drop targets
    }
  });
}
// Enhanced skip link feedback
document.addEventListener('DOMContentLoaded', () => {
  const skipLink = document.querySelector('.skip-link');
  const mainContent = document.getElementById('main');
  
  if (skipLink && mainContent) {
    skipLink.addEventListener('click', (e) => {
      // Add visual focus to main content
      mainContent.style.outline = '3px solid var(--brand)';
      mainContent.style.outlineOffset = '2px';
      
      // Remove outline after 3 seconds
      setTimeout(() => {
        mainContent.style.outline = 'none';
      }, 3000);
    });
    
    // Also focus main content when skip link is used
    skipLink.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        setTimeout(() => {
          mainContent.focus();
          mainContent.setAttribute('tabindex', '-1');
        }, 100);
      }
    });
  }
});
// Enhanced Auth System with Login Wall
class AuthSystem {
  constructor() {
    this.currentUser = null;
    this.init();
  }

  init() {
    this.loadUser();
    this.setupEventListeners();
    this.updateUI();
    this.protectContent();
  }

  setupEventListeners() {
    // Login wall buttons
    document.getElementById('wallLoginBtn')?.addEventListener('click', () => this.showAuthModal('login'));
    document.getElementById('wallRegisterBtn')?.addEventListener('click', () => this.showAuthModal('register'));

    // Existing auth buttons (in main app)
    document.getElementById('logoutBtn')?.addEventListener('click', () => this.logout());

    // Modal controls
    document.getElementById('closeModal')?.addEventListener('click', () => this.hideAuthModal());
    document.getElementById('authModal')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) this.hideAuthModal();
    });

    // Form submissions
    document.getElementById('loginFormElement')?.addEventListener('submit', (e) => this.handleLogin(e));
    document.getElementById('registerFormElement')?.addEventListener('submit', (e) => this.handleRegister(e));

    // Auth form switching
    document.querySelectorAll('.switch-auth').forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const target = e.target.dataset.target;
        this.showAuthForm(target);
      });
    });

    // Password strength indicator
    const passwordInput = document.getElementById('registerPassword');
    passwordInput?.addEventListener('input', (e) => this.updatePasswordStrength(e.target.value));

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.hideAuthModal();
    });

    // Protect navigation links
    this.protectNavigationLinks();
  }

  protectContent() {
    const loginWall = document.getElementById('loginWall');
    const mainApp = document.getElementById('mainApp');

    if (this.currentUser) {
      // User is logged in - show main app
      if (loginWall) loginWall.style.display = 'none';
      if (mainApp) mainApp.style.display = 'block';
    } else {
      // User is not logged in - show login wall
      if (loginWall) loginWall.style.display = 'flex';
      if (mainApp) mainApp.style.display = 'none';
    }
  }

  protectNavigationLinks() {
    // Intercept clicks on protected links
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-requires-auth]');
      if (link && !this.isLoggedIn()) {
        e.preventDefault();
        this.showAuthModal('login');
        this.showNotification('Please sign in to access this content', 'info');
      }
    });

    // Protect form submissions
    document.addEventListener('submit', (e) => {
      const form = e.target;
      if (form.hasAttribute('data-requires-auth') && !this.isLoggedIn()) {
        e.preventDefault();
        this.showAuthModal('login');
        this.showNotification('Please sign in to perform this action', 'info');
      }
    });
  }

  showAuthModal(formType = 'login') {
    const modal = document.getElementById('authModal');
    modal.style.display = 'flex';
    this.showAuthForm(formType);
    
    // Focus on first input
    setTimeout(() => {
      const firstInput = modal.querySelector('input');
      firstInput?.focus();
    }, 100);
  }

  hideAuthModal() {
    const modal = document.getElementById('authModal');
    modal.style.display = 'none';
    
    // Reset forms
    document.getElementById('loginFormElement')?.reset();
    document.getElementById('registerFormElement')?.reset();
    this.updatePasswordStrength('');
  }

  showAuthForm(formType) {
    document.getElementById('loginForm').style.display = formType === 'login' ? 'block' : 'none';
    document.getElementById('registerForm').style.display = formType === 'register' ? 'block' : 'none';
  }

  async handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Simple validation
    if (!email || !password) {
      this.showNotification('Please fill in all fields', 'error');
      return;
    }

    // Simulate API call
    this.showNotification('Signing in...', 'loading');
    
    setTimeout(() => {
      const users = this.getUsers();
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        this.currentUser = user;
        this.saveUser(rememberMe);
        this.updateUI();
        this.protectContent();
        this.hideAuthModal();
        this.showNotification(`Welcome back, ${user.name}!`, 'success');
      } else {
        this.showNotification('Invalid email or password', 'error');
      }
    }, 1000);
  }

  async handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      this.showNotification('Please fill in all fields', 'error');
      return;
    }

    if (password !== confirmPassword) {
      this.showNotification('Passwords do not match', 'error');
      return;
    }

    if (password.length < 6) {
      this.showNotification('Password must be at least 6 characters', 'error');
      return;
    }

    // Check if user already exists
    const users = this.getUsers();
    if (users.find(u => u.email === email)) {
      this.showNotification('An account with this email already exists', 'error');
      return;
    }

    // Simulate API call
    this.showNotification('Creating your account...', 'loading');
    
    setTimeout(() => {
      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password, // In real app, this would be hashed
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      localStorage.setItem('brainboost_users', JSON.stringify(users));
      
      this.currentUser = newUser;
      this.saveUser(true);
      this.updateUI();
      this.protectContent();
      this.hideAuthModal();
      this.showNotification(`Welcome to BrainBoost, ${name}!`, 'success');
    }, 1000);
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('brainboost_current_user');
    sessionStorage.removeItem('brainboost_current_user');
    this.updateUI();
    this.protectContent();
    this.showNotification('You have been logged out', 'info');
  }

  getUsers() {
    return JSON.parse(localStorage.getItem('brainboost_users') || '[]');
  }

  loadUser() {
    this.currentUser = JSON.parse(localStorage.getItem('brainboost_current_user') || 
                                 sessionStorage.getItem('brainboost_current_user') || 'null');
  }

  saveUser(rememberMe) {
    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem('brainboost_current_user', JSON.stringify(this.currentUser));
  }

  updateUI() {
    const userInitials = document.getElementById('userInitials');
    const userEmail = document.getElementById('userEmail');

    if (this.currentUser && userInitials && userEmail) {
      // Set user info
      const initials = this.currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();
      userInitials.textContent = initials;
      userEmail.textContent = this.currentUser.email;
    }
  }

  updatePasswordStrength(password) {
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    if (!password) {
      strengthBar.style.setProperty('--strength-width', '0%');
      strengthBar.style.setProperty('--strength-color', '#e53e3e');
      strengthText.textContent = 'Password strength';
      return;
    }

    let strength = 0;
    let color = '#e53e3e';
    let text = 'Weak';

    if (password.length >= 6) strength += 25;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;

    if (strength >= 75) {
      color = '#38a169';
      text = 'Strong';
    } else if (strength >= 50) {
      color = '#d69e2e';
      text = 'Medium';
    }

    strengthBar.style.setProperty('--strength-width', `${strength}%`);
    strengthBar.style.setProperty('--strength-color', color);
    strengthText.textContent = text;
  }

  showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
      existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
      <span class="notification__message">${message}</span>
      <button class="notification__close">&times;</button>
    `;

    document.body.appendChild(notification);

    // Add close functionality
    notification.querySelector('.notification__close').addEventListener('click', () => {
      notification.remove();
    });

    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 5000);
  }

  // Utility method to check if user is logged in
  isLoggedIn() {
    return this.currentUser !== null;
  }

  // Utility method to get current user
  getCurrentUser() {
    return this.currentUser;
  }
}

// Initialize auth system when DOM loads
document.addEventListener('DOMContentLoaded', () => {
  const authSystem = new AuthSystem();
  
  // Make auth system globally available if needed
  window.authSystem = authSystem;
  
  // Rest of your existing initialization code...
});