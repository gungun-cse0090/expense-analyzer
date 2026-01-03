let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const list = document.getElementById("list");
const totalEl = document.getElementById("total");
const ctx = document.getElementById("chart");
let chart;

function addExpense() {
  const date = document.getElementById("date").value;
  const category = document.getElementById("category").value;
  const amount = Number(document.getElementById("amount").value);

  if (!date || !category || amount <= 0) {
    alert("Fill all fields properly");
    return;
  }

  expenses.push({ date, category, amount });
  localStorage.setItem("expenses", JSON.stringify(expenses));
  display();
}

function removeExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  display();
}

function display() {
  list.innerHTML = "";
  let total = 0;
  let categorySum = {};

  expenses.forEach((e, i) => {
    total += e.amount;
    categorySum[e.category] = (categorySum[e.category] || 0) + e.amount;

    list.innerHTML += `
      <li>
        ${e.category} - ₹${e.amount}
        <span class="remove" onclick="removeExpense(${i})">❌</span>
      </li>`;
  });

  totalEl.innerText = total;
  drawChart(categorySum);
}

function drawChart(data) {
  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: Object.keys(data),
      datasets: [{
        data: Object.values(data),
        backgroundColor: [
          "#ff6384","#36a2eb","#ffce56","#4bc0c0","#9966ff"
        ]
      }]
    }
  });
}

document.getElementById("darkToggle").onclick = () => {
  document.body.classList.toggle("dark");
};

display();
