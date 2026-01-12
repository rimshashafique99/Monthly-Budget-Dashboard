const form = document.getElementById("incomeForm");
const inputIncome = document.getElementById("income");
const totalIncome = document.getElementById("totalIncome");
const month = document.getElementById("subtitle");


const today = new Date();
const monthName = today.toLocaleString('default', { month: 'long' });
 // get current month
    month.innerText = monthName;

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // handle submission: validate and update UI
    const inputValue = inputIncome.value;
    totalIncome.innerText = inputValue; 


   
  });
} else {
  console.warn('Form with id "incomeForm" not found.');
}
