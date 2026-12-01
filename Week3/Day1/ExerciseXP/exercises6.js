const div = document.getElementById("navBar");
div.setAttribute("id", "socialNetworkNavigation");
const li = document.createElement("li");

const textNode = document.createTextNode("Logout");   // the exercise's intent
li.appendChild(textNode);
const ul = div.querySelector("ul");
ul.appendChild(li);
console.log(ul.firstElementChild.textContent);
console.log(ul.lastElementChild.textContent);
