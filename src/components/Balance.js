import React from "react";

function Balance({ transactions }) {
  const amounts = transactions.map((t) => t.amount);
  const total = amounts.reduce((acc, val) => acc + val, 0);
  const income = amounts
    .filter((val) => val > 0)
    .reduce((acc, val) => acc + val, 0);
  const expense = amounts
    .filter((val) => val < 0)
    .reduce((acc, val) => acc + val, 0);

  return (
    <div className="balance-container">
      <h3>Balance: ₹{total}</h3>
      <div className="inc-exp-container">
        <div>
          <h4>Income</h4>
          <p className="money plus">₹{income}</p>
        </div>
        <div>
          <h4>Expense</h4>
          <p className="money minus">₹{Math.abs(expense)}</p>
        </div>
      </div>
    </div>
  );
}

export default Balance;
