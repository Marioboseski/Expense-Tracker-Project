const form = document.querySelector(".expense-tracker-form");
const nameInput = document.getElementById("expense-name-input");
const amountInput = document.getElementById("expense-amount-input");
const expensesContainer = document.querySelector(".expense-amount-container");

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadExpenses() {
    return JSON.parse(localStorage.getItem("expenses")) || [];
}

let expenses = loadExpenses();

function renderExpenses() {
    expensesContainer.innerHTML = "";

    expenses.forEach((expense) => {
        const newDiv = document.createElement("div");
        newDiv.classList.add("js-expenses-container");

        const nameParagraph = document.createElement("p");
        nameParagraph.classList.add("js-name-paragraph");
        nameParagraph.innerHTML = expense.name;

        const amountParagraph = document.createElement("p");
        amountParagraph.classList.add("js-amount-paragraph");
        amountParagraph.innerHTML = expense.amount;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete expense";
        deleteButton.classList.add("js-delete-button");

        deleteButton.addEventListener("click", () => {
            expenses = expenses.filter(e => !(e.name === expense.name && e.amount === expense.amount));
            saveExpenses();
            renderExpenses();
        });

        newDiv.append(nameParagraph, amountParagraph, deleteButton);
        expensesContainer.append(newDiv);
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const expenseName = nameInput.value.trim();
    const expenseAmount = amountInput.value.trim();

    if (expenseName === "" || expenseAmount === "") {
        return;
    }
    if (isNaN(expenseAmount) || Number(expenseAmount) <= 0) {
        alert("Please enter a valid number");
        return;
    }

    expenses.push({ name: expenseName, amount: expenseAmount });
    saveExpenses();
    renderExpenses();
    form.reset();
});

renderExpenses();





