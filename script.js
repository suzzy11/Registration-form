const form = document.getElementById("registrationForm");


    form.addEventListener("submit", function(event) {

    const name = document.getElementById("name").value.trim();
    const date = document.getElementById("date").value.trim();
    const subject = document.getElementById("subject").value;
    

    form.reset();
});