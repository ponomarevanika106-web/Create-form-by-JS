const body = document.body;

class Person {
    constructor(data) {
        Object.assign(this, data);
    }
}

const container = document.createElement("div");
container.className = "container";

// TITLE
const title = document.createElement("h1");
title.textContent = "CREATE AN ACCOUNT";

// SUBTITLE
const subtitle = document.createElement("p");
subtitle.className = "subtitle";
subtitle.textContent =
    "We always keep your name and email address private.";

// FORM
const form = document.createElement("form");
form.className = "form";

// CREATE INPUT
function createInput(type, placeholder, name) {
    const input = document.createElement("input");
    input.type = type;
    input.placeholder = placeholder;
    input.name = name;
    return input;
}

// CREATE ROW
function createRow(input1, input2) {
    const row = document.createElement("div");
    row.className = "row";
    row.append(input1, input2);
    return row;
}

// INPUTS
const firstNameInput = createInput("text", "First name", "firstName");
const lastNameInput = createInput("text", "Last name", "lastName");
const nickNameInput = createInput("text", "Display Name", "nickName");
const emailInput = createInput("email", "Email Address", "email");
const passwordInput = createInput("password", "Password", "password");
const confirmPasswordInput = createInput(
    "password",
    "Password Confirmation",
    "confirmPassword"
);

// ROWS
const row1 = createRow(firstNameInput, lastNameInput);
const row2 = createRow(nickNameInput, emailInput);
const row3 = createRow(passwordInput, confirmPasswordInput);

// EMAIL ERROR
const emailError = document.createElement("div");
emailError.className = "error-message";
emailError.textContent = "Enter a valid email address";
emailError.style.display = "none";

row2.append(emailError);

// PASSWORD ERROR
const passwordError = document.createElement("div");
passwordError.className = "error-message";
passwordError.textContent = "Passwords do not match";
passwordError.style.display = "none";

row3.append(passwordError);

// EMAIL VALIDATION
function validateEmail() {
    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        emailError.style.display = "block";
    } else {
        emailError.style.display = "none";
    }
}

// PASSWORD VALIDATION
function validatePassword() {
    const password = passwordInput.value.trim();
    const confirmPassword = confirmPasswordInput.value.trim();

    if (password !== confirmPassword) {
        passwordError.style.display = "block";
    } else {
        passwordError.style.display = "none";
    }
}

// EMAIL EVENT
emailInput.addEventListener("input", validateEmail);

// PASSWORD EVENTS
passwordInput.addEventListener("input", validatePassword);
confirmPasswordInput.addEventListener("input", validatePassword);

// RADIO OPTION
function createOption(textTitle, textDesc, value) {
    const block = document.createElement("div");
    block.className = "option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "accountType";
    radio.value = value;

    const textBlock = document.createElement("div");
    textBlock.className = "option-text";

    const title = document.createElement("h3");
    title.textContent = textTitle;

    const desc = document.createElement("p");
    desc.textContent = textDesc;

    textBlock.append(title, desc);
    block.append(radio, textBlock);

    return block;
}

// OPTIONS
const option1 = createOption(
    "Join As a Buyer",
    "I am looking for a Name, Logo or Tagline for my business, brand or product.",
    "buyer"
);

const option2 = createOption(
    "Join As a Creative or Marketplace Seller",
    "I plan to submit name ideas, Logo designs or sell names in Domain Marketplace.",
    "seller"
);

// CHECKBOX
const checkboxBlock = document.createElement("div");
checkboxBlock.className = "checkbox";

const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.id = "marketing";
checkbox.name = "marketing";

const label = document.createElement("label");
label.setAttribute("for", "marketing");
label.textContent =
    "Allow Squadhelp to send marketing/promotional offers from time to time";

checkboxBlock.append(checkbox, label);

// BUTTON
const button = document.createElement("button");
button.type = "submit";
button.textContent = "Create account";

// APPEND FORM
form.append(
    row1,
    row2,
    row3,
    option1,
    option2,
    checkboxBlock,
    button
);

// SUBMIT
form.addEventListener("submit", function (event) {
    event.preventDefault();

    validateEmail();
    validatePassword();

    if (
        emailError.style.display === "block" ||
        passwordError.style.display === "block"
    ) {
        return;
    }

    const data = {};
    const inputs = form.querySelectorAll("input");

    inputs.forEach((input) => {
        if (input.type === "password") return;

        if (input.type === "checkbox") {
            data[input.name] = input.checked;
            return;
        }

        if (input.type === "radio") {
            if (input.checked) {
                data[input.name] = input.value;
            }
            return;
        }

        data[input.name] = input.value;
    });

    const person = new Person(data);

    localStorage.setItem(
        person.lastName,
        JSON.stringify(person)
    );

    console.log(person);

    form.reset();

    emailError.style.display = "none";
    passwordError.style.display = "none";
});

// ADD TO PAGE
container.append(title, subtitle, form);
body.append(container);