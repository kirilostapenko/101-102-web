import React, { useState, useEffect } from 'react';
import Overview from './components/Overview';
import AddTransaction from './components/AddTransaction';
import History from './components/History';
import './App.css';

function App() {
  const [page, setPage] = useState('overview');
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="app-container">
      <header>
        <h1>Finance Tracker</h1>
        <nav>
          <button 
            className={page === 'overview' ? 'active' : ''} 
            onClick={() => setPage('overview')}
          >
            Огляд
          </button>
          <button 
            className={page === 'add' ? 'active' : ''} 
            onClick={() => setPage('add')}
          >
            Додати транзакцію
          </button>
          <button 
            className={page === 'history' ? 'active' : ''} 
            onClick={() => setPage('history')}
          >
            Історія
          </button>
        </nav>
      </header>

      <main className="main-content">
        {page === 'overview' && <Overview transactions={transactions} />}
        {page === 'add' && <AddTransaction onAddTransaction={handleAddTransaction} setPage={setPage} />}
        {page === 'history' && <History transactions={transactions} onDeleteTransaction={handleDeleteTransaction} />}
      </main>
    </div>
  );
}

export default App;