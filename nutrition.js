document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('fitbuddy_user') !== null;
    updateSavedMealPlansDisplay();
    
    // Calorie calculator
    const calorieForm = document.getElementById('calorie-calculator');
    if (calorieForm) {
        calorieForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const age = parseInt(document.getElementById('age').value);
            const gender = document.querySelector('input[name="gender"]:checked').value;
            const weight = parseFloat(document.getElementById('weight').value);
            const height = parseFloat(document.getElementById('height').value);
            const activity = parseFloat(document.getElementById('activity').value);
            const goal = document.getElementById('goal').value;
            
            // Calculate BMR using Mifflin-St Jeor Equation
            let bmr;
            if (gender === 'male') {
                bmr = 10 * weight + 6.25 * height - 5 * age + 5;
            } else {
                bmr = 10 * weight + 6.25 * height - 5 * age - 161;
            }
            
            // Calculate maintenance calories
            const maintenanceCalories = Math.round(bmr * activity);
            
            // Calculate target calories based on goal
            let targetCalories;
            if (goal === 'lose') {
                targetCalories = Math.round(maintenanceCalories * 0.8); // 20% deficit
            } else if (goal === 'gain') {
                targetCalories = Math.round(maintenanceCalories * 1.15); // 15% surplus
            } else {
                targetCalories = maintenanceCalories;
            }
            
            // Display results
            document.getElementById('calorie-maintenance').innerHTML = 
                `Maintenance: <strong>${maintenanceCalories}</strong> calories/day`;
            document.getElementById('calorie-target').innerHTML = 
                `Target: <strong>${targetCalories}</strong> calories/day`;
            document.getElementById('calorie-result').style.display = 'block';
        });
    }
    
    // Save meal plan functionality
    document.querySelectorAll('.save-meal-plan').forEach(button => {
        button.addEventListener('click', function() {
            if (!isLoggedIn) {
                alert('Please log in to save meal plans');
                return;
            }
            
            const planName = this.getAttribute('data-plan');
            saveMealPlan(planName);
        });
    });
    
    // Function to save meal plan
    function saveMealPlan(planName) {
        const userData = JSON.parse(localStorage.getItem('fitbuddy_user'));
        const userId = userData.id;
        
        // Get saved meal plans from localStorage
        let savedMealPlans = JSON.parse(localStorage.getItem(`fitbuddy_meal_plans_${userId}`) || '[]');
        
        // Check if meal plan is already saved
        if (savedMealPlans.includes(planName)) {
            alert('This meal plan is already saved to your list');
            return;
        }
        
        // Add meal plan to saved list
        savedMealPlans.push(planName);
        localStorage.setItem(`fitbuddy_meal_plans_${userId}`, JSON.stringify(savedMealPlans));
        
        // Update display
        updateSavedMealPlansDisplay();
        
        alert(`"${planName}" has been added to your saved meal plans!`);
    }
    
    // Function to remove saved meal plan
    window.removeMealPlan = function(planName) {
        const userData = JSON.parse(localStorage.getItem('fitbuddy_user'));
        const userId = userData.id;
        
        // Get saved meal plans from localStorage
        let savedMealPlans = JSON.parse(localStorage.getItem(`fitbuddy_meal_plans_${userId}`) || '[]');
        
        // Remove meal plan from array
        savedMealPlans = savedMealPlans.filter(plan => plan !== planName);
        localStorage.setItem(`fitbuddy_meal_plans_${userId}`, JSON.stringify(savedMealPlans));
        
        // Update display
        updateSavedMealPlansDisplay();
    };
    
    // Function to update saved meal plans display
    function updateSavedMealPlansDisplay() {
        const isLoggedIn = localStorage.getItem('fitbuddy_user') !== null;
        const savedMealPlansList = document.getElementById('saved-meal-plans-list');
        const noSavedMealPlans = document.getElementById('no-saved-meal-plans');
        
        if (!isLoggedIn || !savedMealPlansList || !noSavedMealPlans) {
            return;
        }
        
        const userData = JSON.parse(localStorage.getItem('fitbuddy_user'));
        const userId = userData.id;
        
        // Get saved meal plans from localStorage
        const savedMealPlans = JSON.parse(localStorage.getItem(`fitbuddy_meal_plans_${userId}`) || '[]');
        
        // Clear current list
        savedMealPlansList.innerHTML = '';
        
        // Show/hide no meal plans message
        if (savedMealPlans.length === 0) {
            noSavedMealPlans.style.display = 'block';
            savedMealPlansList.style.display = 'none';
        } else {
            noSavedMealPlans.style.display = 'none';
            savedMealPlansList.style.display = 'flex';
            
            // Add each saved meal plan to the list
            savedMealPlans.forEach(plan => {
                const planCard = document.createElement('div');
                planCard.className = 'col-md-4 mb-3';
                planCard.innerHTML = `
                    <div class="card">
                        <div class="card-body">
                            <h5 class="card-title">${plan}</h5>
                            <button class="btn btn-danger btn-sm" onclick="removeMealPlan('${plan}')">
                                Remove
                            </button>
                        </div>
                    </div>
                `;
                savedMealPlansList.appendChild(planCard);
            });
        }
    }
});