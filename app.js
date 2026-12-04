// 1. Grab HTML elements
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expensesEl = document.getElementById("expenses");
const descInput = document.getElementById("desc-input");
const amountInput = document.getElementById("amount-input");
const addBtn = document.getElementById("add-btn");
const transactionList = document.getElementById("transaction-list");

const STORAGE_KEY = "budgetTrackerTransactions";
let transactions = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// 2. Save to localStorage
function saveTransactions() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

// 3. Calculate and update Balance, Income, and Expenses
function updateTotals() {
    let total = 0;
    let income = 0;
    let expenses = 0;

    transactions.forEach(function (item) {
        total += item.amount;
        if (item.amount > 0) {
            income += item.amount;
        } else {
            expenses += Math.abs(item.amount);
        }
    });

    balanceEl.textContent = "€ " + total.toFixed(2);
    incomeEl.textContent = "€ " + income.toFixed(2);
    expensesEl.textContent = "€ " + expenses.toFixed(2);
}

// 4. Render the transaction list on screen
function renderTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach(function (item) {
        const li = document.createElement("li");
        li.classList.add(item.amount >= 0 ? "plus" : "minus");

        const descSpan = document.createElement("span");
        descSpan.textContent = item.desc;

        const rightSide = document.createElement("div");

        const amountSpan = document.createElement("span");
        const sign = item.amount >= 0 ? "+" : "-";
        amountSpan.textContent = sign + "€" + Math.abs(item.amount).toFixed(2);

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "✕";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", function () {
            deleteTransaction(item.id);
        });

        rightSide.appendChild(amountSpan);
        rightSide.appendChild(deleteBtn);

        li.appendChild(descSpan);
        li.appendChild(rightSide);
        transactionList.appendChild(li);
    });

    updateTotals();
}

// 5. Delete a transaction by its unique ID
function deleteTransaction(id) {
    transactions = transactions.filter(function (item) {
        return item.id !== id;
    });
    saveTransactions();
    renderTransactions();
}

// 6. Add a new transaction
function addTransaction() {
    const desc = descInput.value.trim();
    const amount = parseFloat(amountInput.value);

    if (desc === "" || isNaN(amount) || amount === 0) {
        return;
    }

    const newTransaction = {
        id: Date.now(),
        desc: desc,
        amount: amount
    };

    transactions.push(newTransaction);
    saveTransactions();
    renderTransactions();

    descInput.value = "";
    amountInput.value = "";
    descInput.focus();
}

// 7. Event listener and initial render
addBtn.addEventListener("click", addTransaction);
renderTransactions();