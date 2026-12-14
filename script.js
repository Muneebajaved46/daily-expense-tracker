
let expenses = [];

function addExpense() {
    const name = document.getElementById("expenseName").value.trim();
    const amount = Number(document.getElementById("expenseAmount").value);

    if (name === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid expense and amount!");
        return;
    }

    expenses.push({
        name: name,
        amount: amount
    });

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

    displayExpenses();
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    displayExpenses();
}

function displayExpenses() {
    const list = document.getElementById("expenseList");
    const totalElement = document.getElementById("total");

    list.innerHTML = "";

    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = `${expense.name} - Rs. ${expense.amount}`;

        const button = document.createElement("button");
        button.textContent = "Delete";
        button.onclick = () => deleteExpense(index);

        li.appendChild(span);
        li.appendChild(button);
        list.appendChild(li);
    });

    totalElement.textContent = "Rs. " + total.toLocaleString("en-PK");
}
