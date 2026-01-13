const form = document.getElementById("incomeForm");
const inputIncome = document.getElementById("income");
const totalIncome = document.getElementById("totalIncome");
const month = document.getElementById("subtitle");

const needsLimit = document.getElementById("needsLimitValue");
const wantsLimit = document.getElementById("wantsLimitValue");
const savingLimit = document.getElementById("savingsLimitValue");

// Expenses data store (per-category)
const expenses = {
  needs: [],
  wants: [],
  savings: [],
};

// Wire up Add Expense buttons - each button has data-target (e.g., "needsExpenses")
document
  .querySelectorAll(".addExpenseBtn")
  .forEach((btn) =>
    btn.addEventListener("click", () => addExpenseToCard(btn.dataset.target))
  );

const today = new Date();
const monthName = today.toLocaleString("default", { month: "long" });
// get current month
month.innerText = monthName;

//divide total income into 50/30/20
function divideValue(income) {
  const amount = Number(income);
  if (isNaN(amount) || amount < 0) {
    console.error("Invalid input: Please provide a non-negative number.");
    return;
  }
  const needsPercent = 0.5;
  const wantsPercent = 0.3;
  const savingPercent = 0.2;

  const needsAmount = Math.round(amount * needsPercent);
  const wantsAmount = Math.round(amount * wantsPercent);
  const savingAmount = Math.round(amount * savingPercent);

  // assign computed amounts to the DOM elements
  needsLimit.innerText = needsAmount;
  wantsLimit.innerText = wantsAmount;
  savingLimit.innerText = savingAmount;
}
// add an expense to the targeted card (uses map/filter for rendering and totals)
function addExpenseToCard(targetId){
  const container = document.getElementById(targetId); // e.g., "needsExpenses"
  const nameInput = container.querySelector('.expense-name');
  const amountInput = container.querySelector('.expense-amount');

  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);
  if (!name || isNaN(amount) || amount < 0) {
    console.error('Invalid inputs');
    return;
  }

  const key = targetId.includes('needs') ? 'needs' : targetId.includes('wants') ? 'wants' : 'savings';

  // store
  expenses[key].push({ name, amount });

  // render using map -> HTML
  const displayList = document.getElementById(`${key}List`);
  displayList.innerHTML = expenses[key]
    .map(e => `<li>${e.name} — $${e.amount.toFixed(2)}</li>`)
    .join('');

  // clear inputs
  nameInput.value = '';
  amountInput.value = 0;

  // update totals and overall spent
  updateCardTotals(key);
  updateTotalSpent();
}

function updateCardTotals(key){
  const total = expenses[key]
    .map(e => e.amount)
    .filter(a => a > 0)
    .reduce((s, a) => s + a, 0);

  document.getElementById(`${key}Total`).innerText = total.toFixed(2);

  const limit = Number(document.getElementById(`${key}LimitValue`).innerText) || 0;
  const statusEl = document.getElementById(`${key}Status`);
  if (total > limit) {
    statusEl.innerText = 'Over limit';
    statusEl.classList.add('over');
  } else {
    statusEl.innerText = 'Within limit';
    statusEl.classList.remove('over');
  }
}

function updateTotalSpent(){
  const totalSpent = ['needs','wants','savings']
    .map(k => expenses[k].map(e => e.amount).reduce((s,a) => s + a, 0))
    .reduce((s,a) => s + a, 0);

  document.getElementById('totalSpentValue').innerText = totalSpent.toFixed(2);

  const income = Number(totalIncome.innerText) || 0;
  const totalStatus = document.getElementById('totalStatus');
  if (totalSpent > income) {
    totalStatus.innerText = 'Over budget';
    totalStatus.classList.add('over');
  } else {
    totalStatus.innerText = 'Within budget';
    totalStatus.classList.remove('over');
  }
}
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // handle submission: validate and update UI
    const inputValue = inputIncome.value;
    totalIncome.innerText = inputValue;
    divideValue(inputValue);
  });
} else {
  console.warn('Form with id "incomeForm" not found.');
}
