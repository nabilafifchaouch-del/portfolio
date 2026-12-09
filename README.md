# Hewen & Nabila Portfolio
ITC 240 Web Fluency, Fall 2026
Students: Hewen Chen and Nabila Afif Chaouch | UMB emails: N.AfifChaouch001@umb.edu, Hewen.Chen001@umb.edu

## About this project
We created this portfolio website to present our academic projects, technical skills, educational backgrounds, and professional experience. Our goal is to introduce ourselves to potential employers and demonstrate our abilities in information technology. Through this project, we applied what we learned in HTML, CSS, and JavaScript to build a responsive and interactive website.

## Live site 
https://nabilafifchaouch-del.github.io/portfolio/

## Features

### Dark Mode
Event: click

When the user clicks the Dark mode button, the website switches between light and dark mode. The button text also changes depending on the current mode.

### Dynamic Project Cards
Event: None

All our project information is stored in a JavaScript array. We created the renderProjects function to display each project automatically on the website instead of writing each project card directly in HTML.


### Project Filtering 
Event: click

When the user selects a category, JavaScript filters the projects and displays only those that belong to the selected category. Clicking the All button displays all the projects again.

### Contact Form Validation 
Events: input, submit

To help visitors complete the contact form correctly, we added a character counter that updates as they type their message. When they click the Send button, JavaScript checks that the name is not empty, the email address has the required format, and the message contains at least 20 characters, displaying error messages if any of these conditions are not met.

### Technical Skills Button
Event: click

To give visitors more information about our projects, we included a button that displays the technical skills used to develop each project. Visitors can click the same button again to return to the project description.

### How to run it 

1- Download the project folder to your computer.
2- Launch Visual Studio Code and open the project folder.
3- Locate the index.html file.
4- Right-click on the file and select Open with Live Server.
5- The website will open in your browser, where you can
   explore and test its interactive features.

### files

-index.html: Contains the structure and content of our website.
-styles.css: Controls the design, layout, colors, and responsiveness.
-script.js: Manages the interactive features of our website.
-images/: Contains our profile pictures and project images.
-README.md: Provides information about our project and instructions on how to run it.


### what I leanred 
### Nabila Afif Chaouch
Through this project, I improved my understanding of HTML, CSS, and JavaScript. I learned how to organize website content using HTML and create a responsive layout using CSS. I also developed a better understanding of the DOM and how JavaScript can modify website content dynamically. Working with event listeners helped me understand how to make a website interactive. This project also helped me improve my debugging and problem solving skills.

### Hewen chen 
Through the process of completing this project, I've been able to refine my understanding of HTML, CSS, the DOM structure, and the utilization of events. I've learned that in any of the three languages: HTML, CSS and JavaScript, everything is case sensitive. For example, I couldn't get two of the four project images to load until I found two capitalized "I"s, this showed me the importance of ensuring the code I write is correct. I also learned the impact that the DOM can have on a webpage and how it allows web developers more flexibility in their JavaScript file.



### A problem I solved
### Nabila Afif Chaouch

During this project, I had an issue with some images that were not showing on the website. To understand
the problem, I checked the image folder and compared the file names with the paths in JavaScript. I realized
that I was using the wrong file extensions. Once I corrected them, the images appeared on the website.
This helped me understand the importance of using correct file names and paths.

### Hewen chen
I was initially unable to load the first two images in my projects array. At first I was under the impression that I had downloaded the images as a png or jpg, but the images had the correct extentions: jpeg. The correction that solved the issue was changing the "Image" tags in my array to "image", this change allowed my image1.jpeg and image2.jpeg to load on the website.




### who did what 
### Nabila Afif Chaouch 
I worked closely with Hewen throughout the development of our portfolio website. We contributed to writing
the HTML, CSS, and JavaScript code, exchanged ideas,
and helped each other solve technical problems.


### hewen 
We contributed to troubleshooting issues on the  technical skills button functionality, dark mode button functionality and styling for various elements of the page, including the responsive mobile interface.




## credits:
### images sources:

Harbor Books Website: image1  https://booksontheharbor.com/

Personal Budget Calculator: image2    https://unsplash.com/photos/financial-chart-with-glowing-trend-lines-AM3wYIikxO4

Interactive Campus Events Board: image3   https://www.behance.net/gallery/175424429/Eventure-UX-UI-case-study-Event-website

Student Database Management System: image4 |   https://www.pk-anexcelexpert.com/project-management-student-dashboard-in-power-bi/


### tutorials 
We mainly used the course materials, lecture notes, and coding examples provided by our professor to
develop our portfolio website.



### AI Tools used 
We used ChatGPT and Claude as additional learning resources throughout the project. These tools helped
us understand coding concepts, improve our code, and troubleshoot technical issues.






