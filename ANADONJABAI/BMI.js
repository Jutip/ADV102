document.addEventListener('DOMContentLoaded', function() {
    const calcBtn = document.getElementById('calcBtn');
    const output = document.getElementById('output');

    calcBtn.addEventListener('click', function() {
        // 1. Get the values from inputs
        const weight = parseFloat(document.getElementById('weightInput').value);
        const heightCm = parseFloat(document.getElementById('heightInput').value);

        // 2. Validation
        if (isNaN(weight) || isNaN(heightCm) || heightCm <= 0) {
            output.innerText = "Please enter valid numbers!";
            output.style.color = "#d9534f"; 
            return;
        }

        // 3. Math: Convert cm to meters, then calculate
        const heightInMeters = heightCm / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        const result = parseFloat(bmi.toFixed(2)); 

        // 4. Categorize and Choose Color
        let category = "";
        let color = "";

        if (result < 18.5) {
            category = "Underweight";
            color = "#5bc0de"; // Blue
        } else if (result < 25) {
            category = "Normal weight";
            color = "#5cb85c"; // Green
        } else if (result < 30) {
            category = "Overweight";
            color = "#f0ad4e"; // Orange
        } else {
            category = "Obese";
            color = "#d9534f"; // Red
        }

        // 5. Display the result
        output.innerText = `Your BMI is ${result} (${category})`;
        output.style.color = color;
    });
});