
const viewAllBtn = document.querySelector('.view-all-btn');
const transactionList = document.querySelector('.transaction-list');


const sampleTransactions = [
  {
    icon: 'fa-utensils',
    name: 'Dinner',
    date: 'Jul 28, 7:30 PM',
    amount: -32.50,
    type: 'debit'
  },
  {
    icon: 'fa-train',
    name: 'Monthly Pass',
    date: 'Jul 27, 8:15 AM',
    amount: -85.00,
    type: 'debit'
  },
  {
    icon: 'fa-arrow-down',
    name: 'Interest',
    date: 'Jul 25, 12:00 AM',
    amount: 12.34,
    type: 'credit'
  }
];


viewAllBtn.addEventListener('click', () => {
  transactionList.innerHTML = ''; 
  
  
  sampleTransactions.forEach((txn, index) => {
    const txnItem = document.createElement('div');
    txnItem.className = 'transaction-item';
    txnItem.style.animationDelay = `${0.1 * index}s`;
    
    txnItem.innerHTML = `
      <div class="transaction-icon">
        <i class="fas ${txn.icon}"></i>
      </div>
      <div class="transaction-details">
        <h4>${txn.name}</h4>
        <p>${txn.date}</p>
      </div>
      <div class="transaction-amount ${txn.type}">
        ${txn.amount < 0 ? '-' : '+'}$${Math.abs(txn.amount).toFixed(2)}
      </div>
    `;
    
    transactionList.appendChild(txnItem);
  });
  
  viewAllBtn.innerHTML = 'Collapse <i class="fas fa-chevron-up"></i>';
  viewAllBtn.onclick = () => window.location.reload();
});


setTimeout(() => {
  document.querySelectorAll('.transaction-item').forEach((item, i) => {
    item.style.animationDelay = `${i * 0.1}s`;
  });
}, 300);