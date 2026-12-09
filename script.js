// Project card data

const projects = [
   {
    title: "Harbor Books Website",
    description: "A responsive bookstore website developed to allow access to books.",
    category: "Web",
    image: "images/image1.jpg",
    skills: ["HTML", "CSS", "Flexbox", "Media Queries"]
},
    

     {
    title: "Personal Budget Calculator",
    description: "An interactive application that allows users to enter their income and expenses, calculate their total spending, and determine their remaining budget.",
    category: "Business",
    image: "images/image2.jpg",
    skills: ["JavaScript", "HTML", "Form Validation"]
},

 {  title: "Interactive Campus Events Board",
        description: "An interactive website that allows users to explore campus events, filter events by category, and display additional information.",
        category: "Web",
        image: "images/image3.jpg",
        skills: ["HTML", "CSS", "JavaScript", "DOM Manipulation"]
},       
{
    title: "Student Database Management System",
    description: "A database project designed to organize student records, retrieve information using SQL queries, and manage academic data efficiently.",
    category: "Data",
    image: "images/image4.jpg",
    skills: ["SQL", "Database Design", "Data Retrieval"]
}];

// Dark mode toggle
const darkModeBtn = document.getElementById("darkModeToggle");
darkModeBtn.addEventListener("click", () => {
document.body.classList.toggle('dark-mode');
if (document.body.classList.contains('dark-mode')) {
darkModeBtn.textContent = 'Light mode';
} else {
darkModeBtn.textContent = 'Dark mode';
}
});


// Calls to empty projectCards div in HTML
const projectsContainer = document.querySelector("#projectCards");

// Renders project card filter buttons
function renderProjects(list) {
const filterButtons = document.querySelectorAll("#filters button");
filterButtons.forEach((button) => {

// If filter button clicked then turn green
button.addEventListener("click", (event) => {
button.classList.toggle("clicked");
filterButtons.forEach((b) => b.classList.remove("clicked"));
button.classList.toggle("clicked");


// category variable targets dataset category for project card
const category = event.target.dataset.category;
let list;
if (category === 'all') {
list = projects;
} else {
list = projects.filter((item) => item.category === category);
}
renderProjects(list); //Draws project cards
filterButtons.forEach((b) => b.classList.remove("active"));
button.classList.add("active");
});
});


//Form submission
const form = document.querySelector("#contactForm");
form.addEventListener("submit", (event) => {
event.preventDefault();

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");
nameError.textContent = "";
emailError.textContent = "";
messageError.textContent = "";
const name = nameInput.value.trim();
const email = emailInput.value.trim();
const message = messageInput.value.trim();

if (name === "") {
nameError.textContent = "Please enter your name.";
}


if (!email.includes("@") || !email.includes(".")) {
 emailError.textContent = "Please enter a valid email address.";
}

if (message.length < 20) {
messageError.textContent = "Message must be at least 20 characters.";
}


if (name !== "" && email.includes('@') && email.includes('.') && message.length >= 20) {
const thank = document.querySelector("#thankYouMessage");
//form don't add it yet .
thank.textContent = `Thanks, ${name} !`;
form.classList.add("hidden");
}
});

//Message charachacter count:
const message = document.getElementById("message");
const count = document.getElementById("count");

message.addEventListener("input", function() {
    count.textContent = message.value.length
});

// Empty card element
projectsContainer.textContent = "";
for (const item of list) {

// Building card
const card = document.createElement("div");
card.classList.add("card");
const title = document.createElement("h3")
title.textContent = item.title;

// Shows description of project cards first, then skills button changes to skills
const projectImage = document.createElement("img");
projectImage.src = item.image;
projectImage.alt = item.alt;
const info = document.createElement("p");
info.textContent = item.description;
const skillsButton = document.createElement("button");
skillsButton.textContent = "Technical Skills";

let showingSkills = false;

skillsButton.addEventListener("click", (event) => {
if (showingSkills) {
info.textContent = item.description;
skillsButton.textContent = "Technical Skills";
showingSkills = false;
} else {
info.textContent = "Technical Skills: " + item.skills.join(", ");
skillsButton.textContent = "Description";
showingSkills = true;
}
});

card.append(title, projectImage, info, skillsButton);
projectsContainer.appendChild(card);
}
}
renderProjects(projects);

// Footer w/ updating date


document.getElementById("year").textContent = new Date().getFullYear();


// Project card data
// Gonna need to fill stuff in...
const projects = [
   {
    title: "Harbor Books Website",
    description: "A responsive bookstore website developed to allow access to books.",
    category: "Web",
    image: "images/image1.jpg",
    skills: ["HTML", "CSS", "Flexbox", "Media Queries"]
},
    

     {
    title: "Personal Budget Calculator",
    description: "An interactive application that allows users to enter their income and expenses, calculate their total spending, and determine their remaining budget.",
    category: "Business",
    image: "images/image2.jpg",
    skills: ["JavaScript", "HTML", "Form Validation"]
},

 {  title: "Interactive Campus Events Board",
        description: "An interactive website that allows users to explore campus events, filter events by category, and display additional information.",
        category: "Web",
        image: "images/image3.jpg",
        skills: ["HTML", "CSS", "JavaScript", "DOM Manipulation"]
},       
{
    title: "Student Database Management System",
    description: "A database project designed to organize student records, retrieve information using SQL queries, and manage academic data efficiently.",
    category: "Data",
    image: "images/image4.jpg",
    skills: ["SQL", "Database Design", "Data Retrieval"]
}];

// Dark mode toggle
const darkModeBtn = document.getElementById("darkModeToggle");
darkModeBtn.addEventListener("click", () => {
document.body.classList.toggle('dark-mode');
if (document.body.classList.contains('dark-mode')) {
darkModeBtn.textContent = 'Light mode';
} else {
darkModeBtn.textContent = 'Dark mode';
}
});


// Calls to empty projectCards div in HTML
const projectsContainer = document.querySelector("#projectCards");

// Renders project card filter buttons
function renderProjects(list) {
const filterButtons = document.querySelectorAll("#filters button");
filterButtons.forEach((button) => {

// If filter button clicked then turn green
button.addEventListener("click", (event) => {
button.classList.toggle("clicked");
filterButtons.forEach((b) => b.classList.remove("clicked"));
button.classList.toggle("clicked");


// category variable targets dataset category for project card
const category = event.target.dataset.category;
let list;
if (category === 'all') {
list = projects;
} else {
list = projects.filter((item) => item.category === category);
}
renderProjects(list); //Draws project cards
filterButtons.forEach((b) => b.classList.remove("active"));
button.classList.add("active");
});
});


//Form submission
const form = document.querySelector("#contactForm");
form.addEventListener("submit", (event) => {
event.preventDefault();

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");
nameError.textContent = "";
emailError.textContent = "";
messageError.textContent = "";
const name = nameInput.value.trim();
const email = emailInput.value.trim();
const message = messageInput.value.trim();

if (name === "") {
nameError.textContent = "Please enter your name.";
}

// Not sure if this works.. check!!
if (!email.includes("@") || !email.includes(".")) {
 emailError.textContent = "Please enter a valid email address.";
}

if (message.length < 20) {
messageError.textContent = "Message must be at least 20 characters.";
}

// Email requirement check not working.. fix later
if (name !== "" && email.includes('@') && email.includes('.') && message.length >= 20) {
const thank = document.querySelector("#thankYouMessage");
//form don't add it yet .
thank.textContent = `Thanks, ${name} !`;
form.classList.add("hidden");
}
});

//Message charachacter count:
const message = document.getElementById("message");
const count = document.getElementById("count");

message.addEventListener("input", function() {
    count.textContent = message.value.length
});

// Empty card element
projectsContainer.textContent = "";
for (const item of list) {

// Building card
const card = document.createElement("div");
card.classList.add("card");
const title = document.createElement("h3")
title.textContent = item.title;

// Shows description of project cards first, then skills button changes to skills
const projectImage = document.createElement("img");
projectImage.src = item.image;
projectImage.alt = item.alt;
const info = document.createElement("p");
info.textContent = item.description;
const skillsButton = document.createElement("button");
skillsButton.textContent = "Technical Skills";

let showingSkills = false;

skillsButton.addEventListener("click", (event) => {
if (showingSkills) {
info.textContent = item.description;
skillsButton.textContent = "Skills";
showingSkills = false;
} else {
info.textContent = item.skills;
skillsButton.textContent = "Description";
showingSkills = true;
}
});

card.append(title, projectImage, info, skillsButton);
projectsContainer.appendChild(card);
}
}
renderProjects(projects);

// Footer w/ updating date


document.getElementById("year").textContent = new Date().getFullYear();


