// Q1. Explain the DOM and its role in Web development.
// Ans:
/*
DOM stands for Document Object Model: It is a programming interface for web documents (like HTML and XML).
The DOM represents the structure of a web page as a tree of objects, where each HTML element becomes a node in the tree.

- JavaScript can interact with and manipulate this tree structure to dynamically change the content, structure, 
  and style of a webpage.

Role in Web Development:-
1. Dynamic Content: Allows JavaScript to:
   Update content without page reload
   Create interactive user interfaces
   Respond to user actions in real-time

2. DOM Manipulation: Enables developers to:
   Change text, HTML, or CSS of elements
   Add or delete elements
   Change element attributes

3. Event Handling: Provides the mechanism to:
   Respond to user interactions (clicks, keypresses, etc.)
   Create interactive web applications
*/ 

// ---------------------------------------------------------------------------------------------------------

// Q2. Explain the concept of event delegation and provide a scenario where it is beneficial.
// Ans:
/*
Event Delegation:- It is a pattern where you attach a single event listener to a parent element rather than multiple listeners to individual child elements. This technique leverages event bubbling in the DOM (where events propagate up from the target element to its ancestors).

How Event Delegation Works:-
1. Single Listener: Instead of adding event listeners to each child element, you add one listener to a common parent
2. Event Bubbling: When an event occurs on a child, it bubbles up to the parent
3. Target Identification: The parent's event handler checks the event.target to determine which child element 
   originated the event.

Beneficial Scenario: Dynamic Lists
Situation: You have a to-do list where users can:
Add new tasks dynamically
Mark tasks as complete by clicking them
Delete tasks by clicking a "×" button

Without Event Delegation:
You'd need to attach listeners to each new task as it's added.
This creates memory overhead and requires manual cleanup.
*/ 

// ------------------------------------------------------------------------------------------------------

// Q3. Explain the concept of Event Bubbling in the DOM.
// Ans:

/*
Event Bubbling:- It is a fundamental concept in DOM event handling that describes how events propagate upward through the DOM tree after they're triggered on an element.

What is Event Bubbling?
When an event occurs on a DOM element:
1. The event is first captured down to the target element (capturing phase)
2. The event reaches the target element (target phase)
3. The event then "bubbles" back up through the DOM tree (bubbling phase)
4. Bubbling means the event travels from the innermost element where it originated up to its parent elements, 
   all the way to the document root.
*/ 
/*
Example:- HTML DOC 
<div id="parent">
  Parent
  <button id="child">Click Me</button>
</div>
*/ 
document.getElementById('parent').addEventListener('click', function() {
  console.log('Parent clicked');
});

document.getElementById('child').addEventListener('click', function() {
  console.log('Child clicked');
});

// When you click on button then OP -> Child clicked -> Parent clicked
// ---------------------------------------------------------------------------------------------------------

// Q4. Explain the purpose of the addEventListener method in JavaScript and how it facilitates event handling in
// the DOM.

// Ans: 

/*
addEventListener:- 
Essentially, addEventListener() is a powerful method used to attach an event handler function to a specified HTML element (or other DOM object, like the document or window object). This function then "listens" for a particular event to occur on that element, and when the event is triggered, the associated function is executed.

How it facilitating DOM event handling:-
1. Selecting an Element: You first select the desired DOM element (e.g., a button, div, or the entire document)
   using methods like document.getElementById(), document.querySelector(), etc.
2. Attaching the Listener: Then, you call the addEventListener() method on that element, providing two crucial arguments:
  1. Event Type: A string representing the type of event to listen for (e.g., "click", "mouseover", "keydown", "submit"). 
  2. Callback Function: The JavaScript function that should be executed when the specified event occurs. 
     This can be a named function, an anonymous function, or a reference to an existing function.


Optional useCapture Parameter: An optional boolean value (defaulting to false) can be provided as a third argument. This parameter controls the event propagation phase:
false (Bubbling): The event listener is triggered during the bubbling phase, where the event starts at the target element and then "bubbles" up the DOM hierarchy to ancestor elements.
true (Capturing): The event listener is triggered during the capturing phase, where the event starts at the outermost element (like the document or window) and "captures" down the DOM tree to the target element. 
Benefits of using addEventListener

*/ 

// Syntax :- 
element.addEventListener(eventType, callbackFunction, useCapture);

// ------------------------------------------------------------------------------------------------------------------

// Q5. Create an HTML page with a button. Use JavaScript to display an alert when the button is clicked.

// Ans:

/*
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Button Alert Example</title>
</head>
<body>

  <h2>Click the Button</h2>
  <button id="alertBtn">Click Me</button>

  <script>
    const button = document.getElementById("alertBtn");

    button.addEventListener("click", function() {
      alert("Button clicked");
    });
  </script>

</body>
</html>

*/ 

// ----------------------------------------------------------------------------------------------------------

// Q6. Create a simple image carousel using HTML and JavaScript, Design a basic HTML structure with images,
// and use JavaScript to implement functionality that allows users to navigate through the images.

// Ans:
/*
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Simple Image Carousel</title>
  <style>
    body {
      text-align: center;
      padding: 50px;
    }
    #carousel {
      width: 400px;
      height: 300px;
      margin: 0 auto;
      position: relative;
    }
    #carousel img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 8px;
    }
    .buttons {
      margin-top: 20px;
    }
    button {
      padding: 10px 20px;
      margin: 0 10px;
      font-size: 16px;
      cursor: pointer;
    }
  </style>
</head>
<body>

  <h2>Image Carousel</h2>
  <div id="carousel">
    <img id="carouselImage" alt="Carousel Image">
  </div>

  <div class="buttons">
    <button onclick="prevImage()">Previous</button>
    <button onclick="nextImage()">Next</button>
  </div>
  
</body>
</html>

*/
// Script File

const images = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1zwhySGCEBxRRFYIcQgvOLOpRGqrT3d7Qng&s",
  "https://images.unsplash.com/photo-1526779259212-939e64788e3c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
  "https://images.unsplash.com/photo-1593696954577-ab3d39317b97?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGZyZWUlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D",
  "https://plus.unsplash.com/premium_photo-1683910767532-3a25b821f7ae?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
];

let currentIndex = 0;
const imageElement = document.getElementById("carouselImage");

function showImage(index) {
  imageElement.src = images[index];
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}

// ---------------------------------------------------------------------------------------------

// Q7. Build a dynamic dropdown menu using HTML and JavaScript. Create an HTML structure for a navigation
// menu with dropdowns. Use JavaScript to toggle the visibility of dropdowns when the user hovers over menu
// items.

/*
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Dynamic Dropdown Menu</title>
  </head>
  <body>
    <nav>
      <ul class="menu">
        <li class="menu-item">
          Home
          <ul class="dropdown">
            <li>Submenu 1</li>
            <li>Submenu 2</li>
            <li>Submenu 3</li>
          </ul>
        </li>

        <li class="menu-item">
          Services
          <ul class="dropdown">
            <li>Submenu 4</li>
            <li>Submenu 5</li>
            <li>Submenu 6</li>
          </ul>
        </li>

        <li class="menu-item">
          Contact
          <ul class="dropdown">
            <li>Submenu 7</li>
            <li>Submenu 8</li>
            <li>Submenu 9</li>
          </ul>
        </li>
      </ul>
    </nav>
  </body>
</html>
*/ 

// Script file
      const menuItems = document.querySelectorAll(".menu-item");

      menuItems.forEach((item) => {
        const dropdown = item.querySelector(".dropdown");

        if (dropdown) {
          item.addEventListener("mouseover", () => {
            dropdown.style.display = "block";
          });

          item.addEventListener("mouseout", () => {
            dropdown.style.display = "none";
          });
        }
      });

// ----------------------------------------------------------------------------------------------------

// Q8. Create a simple dynamic shopping list with the following features

// - The item should appear in the list?
// - Each item should be given a button that can be pressed to delete that item off the list?
// - The input should be emptied and focused ready for you to enter another item

// Ans:

/*
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Dynamic Shopping List</title>
</head>
<body>

  <h2>Shopping List</h2>

  <input type="text" id="itemInput" placeholder="Enter item">
  <button onclick="addItem()">Add</button>

  <ul id="shoppingList"></ul>
  
</body>
</html>
*/
// Script file

const input = document.getElementById("itemInput");
const list = document.getElementById("shoppingList");

function addItem() {
  const itemText = input.value.trim();

  if (itemText === "") {
    alert("Please enter an item.");
    input.focus();
    return;
  }

  const li = document.createElement("li");
  li.textContent = itemText;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = () => {
    list.removeChild(li);
  };

  li.appendChild(deleteBtn);
  list.appendChild(li);

  input.value = "";
  input.focus();
}

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addItem();
  }
});

// ---------------------------------------END------------------------------------------------
