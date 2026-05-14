const body = document.body;

const container = document.createElement("div");
container.className = "container";

// ЗАГОЛОВОК
const title = document.createElement("h1");
title.textContent = "CREATE AN ACCOUNT";

// ПІДЗАГОЛОВОК
const subtitle = document.createElement("p"); 
subtitle.className = "subtitle";
subtitle.textContent = "We always keep your name and email address private.";

// ФОРМА (обгортка для всіх елементів)
const form = document.createElement("form");
form.className = "form"; 

// ФУНКЦІЯ ДЛЯ РЯДКА ВВОДУ
function createRow(type1, placeholder1, type2, placeholder2) {
    const row = document.createElement("div");
    row.className = "row"; 

    const input1 = document.createElement("input");
    input1.type = type1;
    input1.placeholder = placeholder1;

    const input2 = document.createElement("input");
    input2.type = type2;
    input2.placeholder = placeholder2;

    row.append(input1, input2);
    return row;
}

// РЯДКИ ВВОДУ
const row1 = createRow("text", "First name", "text", "Last name");
const row2 = createRow("text", "Display Name", "email", "Email Address");
const row3 = createRow("password", "Password", "password", "Password Confirmation");

// ФУНКЦІЯ ДЛЯ РАДІО-ОПЦІЙ
function createOption(textTitle, textDesc) {
    const block = document.createElement("div"); 
    block.className = "option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "account";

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

// ОПЦІЇ
const option1 = createOption(
    "Join As a Buyer",
    "I am looking for a Name, Logo or Tagline for my business, brand or product."
);

const option2 = createOption(
    "Join As a Creative or Marketplace Seller",
    "I plan to submit name ideas, Logo designs or sell names in Domain Marketplace."
);

// ЧЕКБОКС
const checkboxBlock = document.createElement("div");
checkboxBlock.className = "checkbox"; 

const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.id = "marketing";

const label = document.createElement("label");
label.setAttribute("for", "marketing");
label.textContent = "Allow Squadhelp to send marketing/promotional offers from time to time";

checkboxBlock.append(checkbox, label);

// КНОПКА
const button = document.createElement("button");
button.textContent = "Create account";

form.append(
    row1, 
    row2, 
    row3, 
    option1, 
    option2, 
    checkboxBlock, 
    button
);

container.append(title, subtitle, form);
body.append(container);