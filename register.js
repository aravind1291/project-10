let username;
document.addEventListener("DOMContentLoaded", () => {
    const checkbox = document.getElementById("checkbox");
    const button = document.getElementById("regis");
    checkbox.addEventListener("change", () => {
        button.disabled = !checkbox.checked;
    });
    button.onclick = function(event) {
        event.preventDefault(); 

        
        const firstname = document.getElementById("firstname").value.trim();
        const lastname = document.getElementById("lastname").value.trim();
        username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const age = document.querySelector('input[name="age"]').value.trim();

    if (firstname && lastname && username && password && age) {
            document.getElementById("myH2").textContent = `Hello ${username}! Your registration was successful.`;
        } else {
            document.getElementById("myH2").textContent = `Please fill in all the required fields.`;
        }
    };
});

