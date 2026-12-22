const helloButton = document.getElementById("helloButton");
const message = document.getElementById("message");
helloButton.addEventListener("click", function () {
 message.textContent = "Thank you for visiting my portfolio!";
});