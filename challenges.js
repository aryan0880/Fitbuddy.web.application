document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('fitbuddy_user') !== null;
    
    // Initialize Bootstrap modal
    const progressModal = new bootstrap.Modal(document.getElementById('progressModal'));
    
    // Update UI based on login status
    updateChallengesDisplay();
    
    // Progress slider event
    const progressSlider = document.getElementById('progress-value');
    if (progressSlider) {
        progressSlider.addEventListener('input', function() {
            document.getElementById('progress-display').textContent = this.value + '%';
        });
    }
    
    // Join challenge buttons
    document.querySelectorAll('.join-challenge').forEach(button => {
        button.addEventListener('click', function() {
            if (!isLoggedIn) {
                alert('Please log in to join challenges');
                return;
            }
            
            const challengeName = this.getAttribute('data-challenge');
            joinChallenge(challengeName, this);
        });
    });
    
    // Update progress buttons
    document.querySelectorAll('.update-progress').forEach(button => {
        button.addEventListener('click', function() {
            const challengeName = this.getAttribute('data-challenge');
            openProgressModal(challengeName);
        });
    });
    
    // Save progress button in modal
    document.getElementById('save-progress').addEventListener('click', function() {
        const challengeName = document.getElementById('challenge-name').value;
        const progress = document.getElementById('progress-value').value;
        updateChallengeProgress(challengeName, progress);
        progressModal.hide();
    });
    
    // Function to join a challenge
    function joinChallenge(challengeName, buttonElement) {
        const userData = JSON.parse(localStorage.getItem('fitbuddy_user'));
        const userId = userData.id;
        
        // Get user challenges from localStorage
        let userChallenges = JSON.parse(localStorage.getItem(`fitbuddy_challenges_${userId}`) || '{}');
        
        // Check if already joined
        if (userChallenges[challengeName]) {
            alert('You have already joined this challenge');
            return;
        }
        
        // Add challenge with 0% progress
        userChallenges[challengeName] = {
            progress: 0,
            joinedAt: new Date().toISOString()
        };
        
        // Save to localStorage
        localStorage.setItem(`fitbuddy_challenges_${userId}`, JSON.stringify(userChallenges));
        
        // Update UI
        buttonElement.style.display = 'none';
        buttonElement.nextElementSibling.style.display = 'block';
        
        // Update progress bar
        const progressBar = buttonElement.parentElement.querySelector('.progress-bar');
        progressBar.style.width = '0%';
        progressBar.textContent = '0%';
        
        // Update active challenges section
        updateActiveChallengesDisplay();
        
        alert(`You have successfully joined the "${challengeName}" challenge!`);
    }
    
    // Function to open progress update modal
    function openProgressModal(challengeName) {
        document.getElementById('challenge-name').value = challengeName;
        
        // Get current progress
        const userData = JSON.parse(localStorage.getItem('fitbuddy_user'));
        const userId = userData.id;
        const userChallenges = JSON.parse(localStorage.getItem(`fitbuddy_challenges_${userId}`) || '{}');
        const currentProgress = userChallenges[challengeName]?.progress || 0;
        
        // Set current progress in slider
        const progressSlider = document.getElementById('progress-value');
        progressSlider.value = currentProgress;
        document.getElementById('progress-display').textContent = currentProgress + '%';
        
        // Show modal
        progressModal.show();
    }
    
    // Function to update challenge progress
    function updateChallengeProgress(challengeName, progress) {
        const userData = JSON.parse(localStorage.getItem('fitbuddy_user'));
        const userId = userData.id;
        
        // Get user challenges from localStorage
        let userChallenges = JSON.parse(localStorage.getItem(`fitbuddy_challenges_${userId}`) || '{}');
        
        // Update progress
        if (userChallenges[challengeName]) {
            userChallenges[challengeName].progress = parseInt(progress);
            userChallenges[challengeName].lastUpdated = new Date().toISOString();
            
            // Save to localStorage
            localStorage.setItem(`fitbuddy_challenges_${userId}`, JSON.stringify(userChallenges));
            
            // Update UI
            updateChallengesDisplay();
            
            alert(`Progress for "${challengeName}" updated to ${progress}%`);
        }
    }
    
    // Function to update challenges display
    function updateChallengesDisplay() {
        if (!isLoggedIn) {
            return;
        }
        
        const userData = JSON.parse(localStorage.getItem('fitbuddy_user'));
        const userId = userData.id;
        const userChallenges = JSON.parse(localStorage.getItem(`fitbuddy_challenges_${userId}`) || '{}');
        
        // Update challenge cards
        document.querySelectorAll('.challenge-card').forEach(card => {
            const challengeName = card.querySelector('.join-challenge').getAttribute('data-challenge');
            const joinButton = card.querySelector('.join-challenge');
            const updateButton = card.querySelector('.update-progress');
            const progressBar = card.querySelector('.progress-bar');
            
            if (userChallenges[challengeName]) {
                // User has joined this challenge
                joinButton.style.display = 'none';
                updateButton.style.display = 'block';
                
                const progress = userChallenges[challengeName].progress;
                progressBar.style.width = `${progress}%`;
                progressBar.textContent = `${progress}%`;
                progressBar.setAttribute('aria-valuenow', progress);
            } else {
                // User has not joined this challenge
                joinButton.style.display = 'block';
                updateButton.style.display = 'none';
            }
        });
        
        // Update active challenges section
        updateActiveChallengesDisplay();
    }
    
    // Function to update active challenges display
    function updateActiveChallengesDisplay() {
        const activeChallengesList = document.getElementById('active-challenges-list');
        const noActiveChallenges = document.getElementById('no-active-challenges');
        
        if (!isLoggedIn || !activeChallengesList || !noActiveChallenges) {
            return;
        }
        
        const userData = JSON.parse(localStorage.getItem('fitbuddy_user'));
        const userId = userData.id;
        const userChallenges = JSON.parse(localStorage.getItem(`fitbuddy_challenges_${userId}`) || '{}');
        
        // Clear current list
        activeChallengesList.innerHTML = '';
        
        const challengeNames = Object.keys(userChallenges);
        
        // Show/hide no challenges message
        if (challengeNames.length === 0) {
            noActiveChallenges.style.display = 'block';
            activeChallengesList.style.display = 'none';
        } else {
            noActiveChallenges.style.display = 'none';
            activeChallengesList.style.display = 'flex';
            
            // Add each active challenge to the list
            challengeNames.forEach(challenge => {
                const progress = userChallenges[challenge].progress;
                const challengeCard = document.createElement('div');
                challengeCard.className = 'col-md-6 mb-4';
                challengeCard.innerHTML = `
                    <div class="card">
                        <div class="card-body">
                            <h5 class="card-title">${challenge}</h5>
                            <div class="progress mb-3">
                                <div class="progress-bar bg-success" role="progressbar" 
                                    style="width: ${progress}%;" 
                                    aria-valuenow="${progress}" 
                                    aria-valuemin="0" 
                                    aria-valuemax="100">${progress}%</div>
                            </div>
                            <button class="btn btn-primary btn-sm" 
                                onclick="openProgressModal('${challenge}')">
                                Update Progress
                            </button>
                        </div>
                    </div>
                `;
                activeChallengesList.appendChild(challengeCard);
            });
        }
    }
    
    // Make openProgressModal available globally
    window.openProgressModal = openProgressModal;
});