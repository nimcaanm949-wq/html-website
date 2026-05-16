function showMessage() {
    alert("Welcome To Royal Taste Restaurant!");
}

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you " + name + "! Your message has been sent.");

    form.reset();
});