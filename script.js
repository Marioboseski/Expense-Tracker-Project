const form = document.querySelector(".expense-tracker-form");
const nameInput = document.getElementById("expense-name-input");
const amountInput = document.getElementById("expense-amount-input");
const expensesContainer = document.querySelector(".expense-amount-container");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const expenseName = nameInput.value.trim();
    const expenseAmount = amountInput.value.trim();

    const expenseObj = [{
        name: expenseName,
        amount: expenseAmount
    }];

    localStorage.setItem("expenses", JSON.stringify(expenseObj));

    if (expenseName === ""  || expenseAmount === "") {
        return;
    } else if (isNaN (expenseAmount) || Number (expenseAmount) <= 0) {
        alert ("Please enter a valid number");
        return;
    }

    const dataExpenses = JSON.parse(localStorage.getItem("expenses"));
    console.log(dataExpenses);
    dataExpenses.forEach(function(dataExpense) {

    const newDiv = document.createElement("div");
    newDiv.classList.add("js-expenses-container");

    const ExpenseNameParagraph = document.createElement("p");
    ExpenseNameParagraph.classList.add("js-name-paragraph");
    ExpenseNameParagraph.innerHTML = expenseName;

    const ExpenseAmountParagraph = document.createElement("p")
    ExpenseAmountParagraph.classList.add("js-amount-paragraph");
    ExpenseAmountParagraph.innerHTML = expenseAmount;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete expense";
    deleteButton.classList.add("js-delete-button");

    newDiv.append(ExpenseNameParagraph,ExpenseAmountParagraph,deleteButton);

    deleteButton.addEventListener("click", function () {
        newDiv.remove();
    });

    expensesContainer.append(newDiv);
    form.reset(); 
    });
});



