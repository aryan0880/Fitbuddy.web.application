document.addEventListener('DOMContentLoaded', function() {
  // Get form and result elements
  const bmiForm = document.getElementById('bmi-form');
  const bmiResult = document.getElementById('bmi-result');
  const bmiValue = document.getElementById('bmi-value');
  const bmiCategory = document.getElementById('bmi-category');
  const bmiPointer = document.getElementById('bmi-pointer');
  const bmiDescription = document.getElementById('bmi-description');

  // Add event listener to form submission
  bmiForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get input values
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const weightUnit = document.getElementById('weight-unit').value;
    const heightUnit = document.getElementById('height-unit').value;
    
    // Convert to metric if needed
    let weightKg = weight;
    let heightCm = height;
    
    if (weightUnit === 'lbs') {
      weightKg = weight * 0.453592; // Convert pounds to kg
    }
    
    if (heightUnit === 'in') {
      heightCm = height * 2.54; // Convert inches to cm
    }
    
    // Calculate BMI
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const roundedBmi = Math.round(bmi * 10) / 10;
    
    // Display result
    bmiValue.textContent = roundedBmi;
    
    // Set category and position pointer
    let category, color, pointerPosition, description;
    
    if (bmi < 18.5) {
      category = 'Underweight';
      color = '#17a2b8';
      pointerPosition = 12.5; // Position at 1/8 of the scale
      description = 'You are underweight. Consider consulting with a healthcare professional about a healthy weight gain plan.';
    } else if (bmi < 25) {
      category = 'Normal weight';
      color = '#28a745';
      pointerPosition = 37.5; // Position at 3/8 of the scale
      description = 'You have a healthy weight. Maintain a balanced diet and regular physical activity.';
    } else if (bmi < 30) {
      category = 'Overweight';
      color = '#ffc107';
      pointerPosition = 62.5; // Position at 5/8 of the scale
      description = 'You are overweight. Consider increasing physical activity and making dietary adjustments.';
    } else {
      category = 'Obese';
      color = '#dc3545';
      pointerPosition = 87.5; // Position at 7/8 of the scale
      description = 'You are in the obese category. It is recommended to consult with a healthcare professional for a personalized weight management plan.';
    }
    
    bmiCategory.textContent = category;
    bmiCategory.className = 'alert mt-2';
    bmiCategory.classList.add('alert-' + getBootstrapColorClass(color));
    bmiPointer.style.left = pointerPosition + '%';
    bmiDescription.textContent = description;
    
    // Show result
    bmiResult.style.display = 'block';
  });
  
  // Helper function to convert hex colors to Bootstrap color classes
  function getBootstrapColorClass(hexColor) {
    const colorMap = {
      '#17a2b8': 'info',
      '#28a745': 'success',
      '#ffc107': 'warning',
      '#dc3545': 'danger'
    };
    return colorMap[hexColor] || 'primary';
  }
});