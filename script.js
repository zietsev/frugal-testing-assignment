const form = document.getElementById("registrationForm");
const submitBtn = document.getElementById("submitBtn");
const successMessage = document.getElementById("successMessage");

const countrySelect = document.getElementById("country");
const stateSelect = document.getElementById("state");
const citySelect = document.getElementById("city");

/* Country → State → City data */
const locationData = {
    India: {
        Maharashtra: ["Mumbai", "Pune"],
        Karnataka: ["Bangalore", "Mysore"]
    },
    USA: {
        California: ["Los Angeles", "San Francisco"],
        Texas: ["Houston", "Dallas"]
    }
};

/* Populate states */
countrySelect.addEventListener("change", function () {
    stateSelect.innerHTML = `<option value="">Select State</option>`;
    citySelect.innerHTML = `<option value="">Select City</option>`;

    if (this.value) {
        for (let state in locationData[this.value]) {
            stateSelect.innerHTML += `<option value="${state}">${state}</option>`;
        }
    }
    validateForm();
});

/* Populate cities */
stateSelect.addEventListener("change", function () {
    citySelect.innerHTML = `<option value="">Select City</option>`;

    if (this.value) {
        const cities = locationData[countrySelect.value][this.value];
        cities.forEach(city => {
            citySelect.innerHTML += `<option value="${city}">${city}</option>`;
        });
    }
    validateForm();
});

/* Validate entire form */
function validateForm() {
    let isValid = true;

    // First Name
    if (!firstName.value.trim()) {
        showError("firstNameError", "First name is required");
        isValid = false;
    } else clearError("firstNameError");

    // Last Name
    if (!lastName.value.trim()) {
        showError("lastNameError", "Last name is required");
        isValid = false;
    } else clearError("lastNameError");

    // Email
    if (!email.value.includes("@") || email.value.includes("tempmail")) {
        showError("emailError", "Enter a valid email (no disposable domains)");
        isValid = false;
    } else clearError("emailError");

    // Phone
    if (!phone.value.match(/^[0-9]{10}$/)) {
        showError("phoneError", "Enter a valid 10-digit phone number");
        isValid = false;
    } else clearError("phoneError");

    // Age
    if (!age.value || age.value < 18) {
        showError("ageError", "Age must be 18 or above");
        isValid = false;
    } else clearError("ageError");

    // Gender
    if (!document.querySelector('input[name="gender"]:checked')) {
        showError("genderError", "Please select gender");
        isValid = false;
    } else clearError("genderError");

    // Password
    if (password.value.length < 8) {
        showError("passwordError", "Password must be at least 8 characters");
        isValid = false;
    } else clearError("passwordError");

    // Confirm Password
    if (password.value !== confirmPassword.value) {
        showError("confirmPasswordError", "Passwords do not match");
        isValid = false;
    } else clearError("confirmPasswordError");

    // Terms
    if (!terms.checked) {
        showError("termsError", "You must agree to terms");
        isValid = false;
    } else clearError("termsError");

    submitBtn.disabled = !isValid;
}

/* Utility functions */
function showError(id, message) {
    document.getElementById(id).innerText = message;
}

function clearError(id) {
    document.getElementById(id).innerText = "";
}

/* Listen to inputs */
form.addEventListener("input", validateForm);

/* Submit handler */
form.addEventListener("submit", function (e) {
    e.preventDefault();
    successMessage.innerText = "Registration Successful!";
    form.reset();
    submitBtn.disabled = true;
});
