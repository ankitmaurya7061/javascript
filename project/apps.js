const form = document.getElementById("form");
const output = document.getElementById("output");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        email: document.getElementById("email").value
    };

    const users = [user];

    users.forEach((user) => {
        output.innerHTML = `
            <p>Name: ${user.name}</p>
            <p>Age: ${user.age}</p>
            <p>Email: ${user.email}</p>
        `;
    });
});
         
