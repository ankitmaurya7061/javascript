const height = 170; // cm
const weight = 67;  // kg

const bmi = weight / ((height / 100) ** 2);

console.log("BMI:", bmi.toFixed(2));

if (bmi < 18.5) {
    console.log("Underweight");
} else if (bmi < 25) {
    console.log("Normal Weight");
} else if (bmi < 30) {
    console.log("Overweight");
} else {
    console.log("Obese");
}