// =========================
// GET HTML ELEMENTS
// =========================

let btn1 = document.querySelector("#btn1");
let btn2 = document.querySelector("#btn2");

let school = document.querySelector("#opti");
let input1 = document.querySelector("#input21");
let input2 = document.querySelector("#input213");

let eyeIcon = document.querySelector("#box4");
let errorMessage = document.querySelector("#error-message");


// =========================
// ERROR MESSAGE FUNCTION
// =========================

function showError(message) {

    errorMessage.innerText = message;
    errorMessage.style.display = "block";

}

function hideError() {

    errorMessage.innerText = "";
    errorMessage.style.display = "none";

}


// =========================
// LOGIN BUTTON
// =========================

btn1.addEventListener("click", function() {

    let schoolValue = school.value.trim();
    let usernameValue = input1.value.trim();
    let passwordValue = input2.value.trim();


    if (schoolValue === "") {

        showError("Please select your school first.");
        school.focus();

    }

    else if (usernameValue === "") {

        showError("Please enter your username.");
        input1.focus();

    }

    else if (passwordValue === "") {

        showError("Please enter your password.");
        input2.focus();

    }

    else {

        hideError();

        alert("All fields are filled successfully!");

    }

});


// =========================
// SHOW / HIDE PASSWORD
// =========================

function togglePassword() {

    if (input2.type === "password") {

        input2.type = "text";

        eyeIcon.innerText = "visibility";

        eyeIcon.title = "Hide Password";

    }

    else {

        input2.type = "password";

        eyeIcon.innerText = "visibility_off";

        eyeIcon.title = "Show Password";

    }

}

eyeIcon.addEventListener("click", togglePassword);


// Keyboard accessibility
eyeIcon.addEventListener("keydown", function(event) {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        togglePassword();

    }

});


// =========================
// FORGOT PASSWORD BUTTON
// =========================

btn2.addEventListener("click", function() {

    let usernameValue = input1.value.trim();

    if (usernameValue === "") {

        alert("Please enter your username first.");

        input1.focus();

    }

    else {

        alert(
            "Please contact your school administrator to reset your password."
        );

    }

});


// =========================
// HIDE ERROR WHEN TYPING
// =========================

input1.addEventListener("input", hideError);

input2.addEventListener("input", hideError);

school.addEventListener("change", hideError);
