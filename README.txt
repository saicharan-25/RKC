Rajkumar College, Raipur - Website Redesign Concept (HTML, CSS, JavaScript)
Student project for InAmigos Foundation, Task 4. Not the official school website.

RUN: unzip, then open index.html in any browser. No installation needed.
FILES: index.html | css/style.css | js/script.js

FEATURES: sticky responsive menu with hamburger on mobile; auto-playing image slider
(arrows, dots, pause for reduced-motion users); animated stats; Academics tabs;
Gallery with lightbox; Admissions steps; enquiry form with validation; contact cards;
skip link, keyboard and screen-reader labels.

TO USE REAL PHOTOS: in index.html each gallery tile is <button class="tile gN">. Add
background-image:url(images/photo.jpg);background-size:cover to the .gN rule in style.css
(slides use .s1 .s2 .s3 the same way).

ENQUIRY FORM: currently a front-end demo (no data is sent). To collect enquiries, send the
form to a backend or an email/form service inside the submit handler in js/script.js.

CONTENT: name, history, board, campus size, streams, facilities and contact details come from
the school's public information; confirm all details with the school before real use.
