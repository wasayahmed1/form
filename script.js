const form = document.getElementById("regForm");
const submitBtn = document.getElementById("submitBtn");

const fields = {
    fname: false,
    lname: false,
    surname: false,
    email: false,
    password: false,
    confirmPassword: false,
    gender: false,
    country: false,
    terms: false
};

function validateForm() {
    submitBtn.disabled = !Object.values(fields).every(Boolean);
    if (!submitBtn.disabled) submitBtn.classList.add("enabled");
}


function onlyLetters(input, errorField, fieldKey, minLength = 1) {
    const value = input.value.trim();

    if (!/^[A-Za-z ]+$/.test(value)) {
        errorField.textContent = "Only alphabets are allowed";
        fields[fieldKey] = false;
    } else if (value.length < minLength) {
        errorField.textContent = `Must be at least ${minLength} characters`;
        fields[fieldKey] = false;
    } else {
        errorField.textContent = "";
        fields[fieldKey] = true;
    }
    validateForm();
}

fname.addEventListener("input", function () {
    onlyLetters(this, fnameError, "fname", 5);
});

lname.addEventListener("input", function () {
    onlyLetters(this, lnameError, "lname", 2);
});

surname.addEventListener("input", function () {
    onlyLetters(this, surnameError, "surname", 2);
});


email.addEventListener("input", function () {
    const value = this.value;
    if (!value.includes("@") || !value.includes(".")) {
        emailError.textContent = "Please enter a valid email";
        fields.email = false;
    } else {
        emailError.textContent = "";
        fields.email = true;
    }
    validateForm();
});


function validatePassword() {
    const value = password.value;
    const hasUpper = /[A-Z]/.test(value);
    const hasDigit = /\d/.test(value);

    if (value.length < 8 || !hasUpper || !hasDigit) {
        passwordError.textContent =
            "Password must be 8+ chars with uppercase & number";
        fields.password = false;
    } else {
        passwordError.textContent = "";
        fields.password = true;
    }
    validateForm();
}

password.addEventListener("input", validatePassword);

confirmPassword.addEventListener("input", function () {
    if (this.value !== password.value) {
        confirmError.textContent = "Passwords do not match";
        fields.confirmPassword = false;
    } else {
        confirmError.textContent = "";
        fields.confirmPassword = true;
    }
    validateForm();
});

document.querySelectorAll(".toggleEye").forEach(icon => {
    icon.addEventListener("click", function () {
        let target = document.getElementById(this.dataset.target);

        if (target.type === "password") {
            target.type = "text";
            this.textContent = "🔓";
        } else {
            target.type = "password";
            this.textContent = "🔒";
        }
    });
});


document.querySelectorAll("input[name='gender']").forEach(g => {
    g.addEventListener("change", function () {
        genderError.textContent = "";
        fields.gender = true;
        validateForm();
    });
});


country.addEventListener("change", function () {
    if (this.value === "") {
        countryError.textContent = "Please select a country";
        fields.country = false;
    } else {
        countryError.textContent = "";
        fields.country = true;
    }
    validateForm();
});

terms.addEventListener("change", function () {
    fields.terms = this.checked;
    termsError.textContent = this.checked ? "" : "You must accept terms";
    validateForm();
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const summary = document.getElementById("summary");
    summary.style.display = "block";
    summary.innerHTML = `
        <h3>Registration Summary</h3>
        <p><strong>Name:</strong> ${fname.value} ${lname.value}</p>
        <p><strong>Email:</strong> ${email.value}</p>
        <p><strong>Gender:</strong> ${document.querySelector("input[name='gender']:checked").value}</p>
        <p><strong>Country:</strong> ${country.value}</p>
    `;
});
