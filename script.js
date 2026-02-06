function toggleMenu() {
    document.getElementById("nav-links").classList.toggle("show");
}
function calculateBMI() {
    const height = document.getElementById("height").value;
    const weight = document.getElementById("weight").value;
    const result = document.getElementById("bmi-result");

    if (height === "" || weight === "") {
        result.innerHTML = "Please enter height and weight";
        return;
    }

    const heightM = height / 100;
    const bmi = (weight / (heightM * heightM)).toFixed(1);

    let status = "";

    if (bmi < 18.5) status = "Underweight";
    else if (bmi < 25) status = "Normal";
    else if (bmi < 30) status = "Overweight";
    else status = "Obese";

    result.innerHTML = `Your BMI is <span style="color:#ff2e2e">${bmi}</span> (${status})`;
}
function calculateAndJoin() {
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const height = document.getElementById("height").value;
    const weight = document.getElementById("weight").value;
    const result = document.getElementById("join-result");

    if (!name || !age || !gender || !height || !weight) {
        result.innerHTML = "Please fill all details";
        return;
    }

    const heightM = height / 100;
    const bmi = (weight / (heightM * heightM)).toFixed(1);

    let plan = "";
    if (bmi < 18.5) plan = "Weight Gain Program";
    else if (bmi < 25) plan = "Fitness Maintenance Program";
    else plan = "Weight Loss Program";

    result.innerHTML = `
        Your BMI: <span style="color:#ff2e2e">${bmi}</span><br>
        Recommended Plan: <strong>${plan}</strong>
    `;

    const message = `Hi Dragon Fitness Studio,%0A
Name: ${name}%0A
Age: ${age}%0A
Gender: ${gender}%0A
BMI: ${bmi}%0A
Recommended Plan: ${plan}`;

    window.open(`https://wa.me/919944352200?text=${message}`, "_blank");
}
