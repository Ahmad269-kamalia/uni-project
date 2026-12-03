const registrationForm = document.getElementById("registrationForm");
const studentCnic = document.getElementById("studentCnic");
const studentPhone = document.getElementById("studentPhone");
const guardianPhone = document.getElementById("guardianPhone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const studentPhoto = document.getElementById("studentPhoto");
const photoPreview = document.getElementById("photoPreview");
const dateOfBirth = document.getElementById("dateOfBirth");

dateOfBirth.max = new Date().toISOString().split("T")[0];

function validatePhone(input) {
    input.value = input.value.replace(/\D/g, "").slice(0, 11);
}

function validateCnic() {
    studentCnic.value = studentCnic.value.replace(/\D/g, "").slice(0, 13);
}

studentPhone.addEventListener("input", function () {
    validatePhone(studentPhone);
});

guardianPhone.addEventListener("input", function () {
    validatePhone(guardianPhone);
});

studentCnic.addEventListener("input", validateCnic);

studentPhoto.addEventListener("change", function () {
    const file = studentPhoto.files[0];

    if (!file) {
        photoPreview.hidden = true;
        photoPreview.removeAttribute("src");
        return;
    }

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
        alert("Please upload only JPG or PNG image.");
        studentPhoto.value = "";
        photoPreview.hidden = true;
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Photo size must be less than 2MB.");
        studentPhoto.value = "";
        photoPreview.hidden = true;
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        photoPreview.src = event.target.result;
        photoPreview.hidden = false;
    };

    reader.readAsDataURL(file);
});

document.querySelectorAll(".password-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
        const target = document.getElementById(button.dataset.target);
        const icon = button.querySelector("i");

        if (target.type === "password") {
            target.type = "text";
            icon.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            target.type = "password";
            icon.classList.replace("fa-eye-slash", "fa-eye");
        }
    });
});

registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!registrationForm.checkValidity()) {
        alert("Please fill all required fields correctly before continuing.");
        registrationForm.reportValidity();
        return;
    }

    if (studentCnic.value.length !== 13) {
        alert("Student B-Form / CNIC must contain exactly 13 digits.");
        studentCnic.focus();
        return;
    }

    if (studentPhone.value.length !== 11) {
        alert("Please enter a valid 11-digit student phone number.");
        studentPhone.focus();
        return;
    }

    if (guardianPhone.value.length !== 11) {
        alert("Please enter a valid 11-digit guardian phone number.");
        guardianPhone.focus();
        return;
    }

    if (password.value.length < 8) {
        alert("Password must contain at least 8 characters.");
        password.focus();
        return;
    }

    if (password.value !== confirmPassword.value) {
        alert("Password and Confirm Password do not match.");
        confirmPassword.focus();
        return;
    }

    alert("All information is valid. Registration form is ready for submission.");

});

registrationForm.addEventListener("reset", function () {
    setTimeout(function () {
        photoPreview.hidden = true;
        photoPreview.removeAttribute("src");
    }, 0);
});
