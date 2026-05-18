// ===========================
// DATA — stores all transactions
// ===========================

// This array holds every transaction the user adds.
// Each transaction is an object: { id, desc, amount, type, category }
let entries = [];


// ===========================
// HELPER — format numbers
// ===========================

// Converts a number like 15000 into "Rs. 15,000"
function formatAmount(number) {
  return "Rs. " + Math.round(number).toLocaleString();
}


// ===========================
// ADD ENTRY
// ===========================

// Called when the user clicks "Add +"
function addEntry() {
  // Step 1: Read values from the form inputs
  const desc     = document.getElementById("desc").value.trim();
  const amount   = parseFloat(document.getElementById("amount").value);
  const type     = document.getElementById("type").value;       // "income" or "expense"
  const category = document.getElementById("category").value;

  // Step 2: Validate — make sure description and amount are filled in
  if (!desc || isNaN(amount) || amount <= 0) {
    alert("Please enter a valid description and amount!");
    return; // Stop here if invalid
  }

  // Step 3: Create a new transaction object and add it to our array
  const newEntry = {
    id: Date.now(), // unique ID using current timestamp
    desc: desc,
    amount: amount,
    type: type,
    category: category
  };

  entries.push(newEntry); // add to the array

  // Step 4: Clear the form inputs for the next entry
  document.getElementById("desc").value   = "";
  document.getElementById("amount").value = "";

  // Step 5: Re-render the page with the updated data
  render();
}


// ===========================
// DELETE ENTRY
// ===========================

// Called when the user clicks × on a transaction
function deleteEntry(id) {
  // filter() creates a NEW array without the item that has the matching id
  entries = entries.filter(function(entry) {
    return entry.id !== id;
  });

  render(); // update the page
}


// ===========================
// RENDER — update the page
// ===========================

// This function reads the `entries` array and updates ALL parts of the page
function render() {

  // --- Calculate totals ---

  // Total income: add up amounts where type === "income"
  let totalIncome = 0;
  for (let i = 0; i < entries.length; i++) {
    if (entries[i].type === "income") {
      totalIncome += entries[i].amount;
    }
  }

  // Total expense: add up amounts where type === "expense"
  let totalExpense = 0;
  for (let i = 0; i < entries.length; i++) {
    if (entries[i].type === "expense") {
      totalExpense += entries[i].amount;
    }
  }

  // Balance = income minus expenses
  const balance = totalIncome - totalExpense;


  // --- Update summary cards ---

  document.getElementById("total-income").textContent  = formatAmount(totalIncome);
  document.getElementById("total-expense").textContent = formatAmount(totalExpense);

  const balanceEl = document.getElementById("balance");
  balanceEl.textContent = formatAmount(balance);

  // Change color: green if balance is positive, red if negative
  if (balance >= 0) {
    balanceEl.className = "card-value balance pos";
  } else {
    balanceEl.className = "card-value balance neg";
  }


  // --- Update the transaction list ---

  const listEl = document.getElementById("list");

  if (entries.length === 0) {
    // Show empty message if no transactions
    listEl.innerHTML = '<p class="empty">No transactions yet. Add one above!</p>';
  } else {
    // Build HTML for each transaction (newest first)
    let listHTML = "";
    const reversed = [...entries].reverse(); // copy and reverse so newest is at top

    for (let i = 0; i < reversed.length; i++) {
      const entry = reversed[i];
      const sign  = entry.type === "income" ? "+" : "-";

      listHTML += `
        <div class="item">
          <div class="item-dot ${entry.type}"></div>
          <div style="flex: 1;">
            <div class="item-desc">${entry.desc}</div>
            <div class="item-cat">${entry.category}</div>
          </div>
          <div class="item-amount ${entry.type}">${sign}${formatAmount(entry.amount)}</div>
          <button class="item-del" onclick="deleteEntry(${entry.id})">×</button>
        </div>
      `;
    }

    listEl.innerHTML = listHTML;
  }


  // --- Update overview bars ---

  const total = totalIncome + totalExpense;

  // Avoid dividing by zero — if no entries, show 0%
  const incomePct  = total > 0 ? Math.round((totalIncome  / total) * 100) : 0;
  const expensePct = total > 0 ? Math.round((totalExpense / total) * 100) : 0;

  document.getElementById("bar-income").style.width  = incomePct  + "%";
  document.getElementById("bar-expense").style.width = expensePct + "%";
  document.getElementById("pct-income").textContent  = incomePct  + "%";
  document.getElementById("pct-expense").textContent = expensePct + "%";
}


// ===========================
// EVENT LISTENER
// ===========================

// Allow pressing Enter in the amount field to add an entry
document.getElementById("amount").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addEntry();
  }
});


// ===========================
// INITIAL RENDER
// ===========================

// Run render once when the page loads so everything starts clean
render();
