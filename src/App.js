import React, { useState } from "react";
import Balance from "./components/Balance";
import TransactionList from "./components/TransactionList";
import AddTransaction from "./components/AddTransaction";

function App() {
  const [transactions, setTransactions] = useState([]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  return (
    <div className="container">
      <h2>Expense Tracker</h2>
      <Balance transactions={transactions} />
      <TransactionList transactions={transactions} />
      <AddTransaction addTransaction={addTransaction} />
    </div>
  );
}

export default App;
