document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('fitbuddy_user') !== null;
    updateSavedWorkoutsDisplay();
    
    // Show workouts by category
    window.showWorkouts = function(category) {
        // Hide all workout lists
        document.querySelectorAll('.workout-list').forEach(list => {
            list.style.display = 'none';
        });
        
        // Show the selected category
        document.getElementById(`${category}-workouts`).style.display = 'block';
        
        // Scroll to the workouts
        document.getElementById(`${category}-workouts`).scrollIntoView({ behavior: 'smooth' });
    };
    
    // Save workout functionality
    document.querySelectorAll('.save-workout').forEach(button => {
        button.addEventListener('click', function() {
            if (!isLoggedIn) {
                alert('Please log in to save workouts');
                return;
            }
            
            const workoutName = this.getAttribute('data-workout');
            saveWorkout(workoutName);
        });
    });
    
    // Function to save workout
    function saveWorkout(workoutName) {
        const userData = JSON.parse(localStorage.getItem('fitbuddy_user'));
        const userId = userData.id;
        
        // Get saved workouts from localStorage
        let savedWorkouts = JSON.parse(localStorage.getItem(`fitbuddy_workouts_${userId}`) || '[]');
        
        // Check if workout is already saved
        if (savedWorkouts.includes(workoutName)) {
            alert('This workout is already saved to your list');
            return;
        }
        
        // Add workout to saved list
        savedWorkouts.push(workoutName);
        localStorage.setItem(`fitbuddy_workouts_${userId}`, JSON.stringify(savedWorkouts));
        
        // Update display
        updateSavedWorkoutsDisplay();
        
        alert(`"${workoutName}" has been added to your saved workouts!`);
    }
    
    // Function to remove saved workout
    window.removeWorkout = function(workoutName) {
        const userData = JSON.parse(localStorage.getItem('fitbuddy_user'));
        const userId = userData.id;
        
        // Get saved workouts from localStorage
        let savedWorkouts = JSON.parse(localStorage.getItem(`fitbuddy_workouts_${userId}`) || '[]');
        
        // Remove workout from array
        savedWorkouts = savedWorkouts.filter(workout => workout !== workoutName);
        localStorage.setItem(`fitbuddy_workouts_${userId}`, JSON.stringify(savedWorkouts));
        
        // Update display
        updateSavedWorkoutsDisplay();
    };
    
    // Function to update saved workouts display
    function updateSavedWorkoutsDisplay() {
        const isLoggedIn = localStorage.getItem('fitbuddy_user') !== null;
        const savedWorkoutsList = document.getElementById('saved-workouts-list');
        const noSavedWorkouts = document.getElementById('no-saved-workouts');
        
        if (!isLoggedIn) {
            return;
        }
        
        const userData = JSON.parse(localStorage.getItem('fitbuddy_user'));
        const userId = userData.id;
        
        // Get saved workouts from localStorage
        const savedWorkouts = JSON.parse(localStorage.getItem(`fitbuddy_workouts_${userId}`) || '[]');
        
        // Clear current list
        savedWorkoutsList.innerHTML = '';
        
        // Show/hide no workouts message
        if (savedWorkouts.length === 0) {
            noSavedWorkouts.style.display = 'block';
            savedWorkoutsList.style.display = 'none';
        } else {
            noSavedWorkouts.style.display = 'none';
            savedWorkoutsList.style.display = 'flex';
            
            // Add each saved workout to the list
            savedWorkouts.forEach(workout => {
                const workoutCard = document.createElement('div');
                workoutCard.className = 'col-md-4 mb-3';
                workoutCard.innerHTML = `
                    <div class="card">
                        <div class="card-body">
                            <h5 class="card-title">${workout}</h5>
                            <button class="btn btn-danger btn-sm" onclick="removeWorkout('${workout}')">
                                Remove
                            </button>
                        </div>
                    </div>
                `;
                savedWorkoutsList.appendChild(workoutCard);
            });
        }
    }
});