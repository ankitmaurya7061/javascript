const container = document.getElementById("container");
const result = document.getElementById("result");

// Update student count
function updateCount() {
    result.innerText = "Total Students : " + container.children.length;
}

updateCount();

// Delete student
const deleteButtons = document.querySelectorAll(".deleteBtn");

for (let button of deleteButtons) {
    button.addEventListener("click", function () {
        this.closest(".card").remove();
        updateCount();
    });
}


const favCard = document.querySelectorAll(".favoriteBtn");

for (let button of favCard) {
    button.addEventListener("click", function () {
        this.closest(".card").classList.add("fav");
    });
}

// Previous Student
const prevBtn = document.querySelectorAll(".prevBtn");

for (let button of prevBtn) {
    button.addEventListener("click", function () {
        const currentCard = this.closest(".card");
        const prevCard = currentCard.previousElementSibling;

        if (prevCard) {
            alert("Previous Student: " + prevCard.children[1].innerText);
        } else {
            alert("No Previous Student");
        }
    });
}

// Next Student
const nextBtn = document.querySelectorAll(".nextBtn");

for (let button of nextBtn) {
    button.addEventListener("click", function () {
        const currentCard = this.closest(".card");
        const nextCard = currentCard.nextElementSibling;

        if (nextCard) {
            alert("Next Student: " + nextCard.children[1].innerText);
        } else {
            alert("No Next Student");
        }
    });
}

const firstBtn = document.getElementById("firstBtn");

firstBtn.addEventListener("click", function () {
    let firstStudent = container.firstElementChild;

    alert(firstStudent.children[0].innerText);
});