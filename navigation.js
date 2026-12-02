const button = document.querySelector(".menu-button");
const list = document.querySelector("#primary-nav");

// This step applies the class "js" to the root html document. 
// button.hidden being set to false makes the button visible by default to the viewer.
// list.dataset.open being set to false set the default to the list the button controls to be closed. 
document.documentElement.classList.add("js");
button.hidden = false;
list.dataset.open = "false";

// This is a function named setMenu that effects the condition open. 
// The button.setAttribute accesses the button in the html document's attribute named "aria-expanded" 
// and applies a String value of "open". The list.dataset.open applies the list with the value open. 
// The reason for this is act as a callable function that opens the list and keeps the aria-expanded 
// and visible state synchronized.
function setMenu(open) {
   button.setAttribute("aria-expanded", String(open));
   list.dataset.open = String(open);
}

// The is an actionable event that occurs when the user clicks the button. 
// The action calls the setMenu function which then opens the list. 
// The event is toggled on and off dependent on the click.
button.addEventListener("click", () => {
    setMenu(button.getAttribute("aria-expanded") !== "true");
});

// This is an event that helps with keyboard accessibility.
// The event is triggered by pressing the arrow down button. 
// Inside the event is a if statement that checks if the escape 
// key was pressed and if the button has aria-expanded set to true (implying the list is open).
// When those conditions are met, the setMenu function is set to false, toggling the menu closed.
// the button.focus() is returining the focus from the list items to the buttton so the 
// keyboard user can continue to through the site. 
document.addEventListener("keydown", (event) => {
   if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
       setMenu(false);
       button.focus();
   }
})

