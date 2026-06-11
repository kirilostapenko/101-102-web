import React, { useState } from 'react';

function History({ transactions, onDeleteTransaction }) {
  const [filter, setFilter] = useState('all');

  const allCategories = ['all', ...new Set(transactions.map(t => t.category))];

  const filteredTransactions = filter === 'all' 
    ? transactions 
    : transactions.filter(t => t.category === filter);

  return (
    <div>
      <div className="form-group filter-section">
        <label>Фільтрація за категорією:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          {allCategories.map(cat => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'Усі категорії' : cat}
            </option>
          ))}
        </select>
      </div>

      {filteredTransactions.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#718096', marginTop: '20px' }}>Транзакцій не знайдено.</p>
      ) : (
        <ul className="transaction-list">
          {filteredTransactions.map(t => (
            <li key={t.id} className="transaction-item">
              <div className="transaction-info">
                <span className="category">{t.category}</span>
                <span className="date">{t.date}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span className={`transaction-amount ${t.type}`}>
                  {t.type === 'income' ? '+' : '-'}{t.amount.toFixed(2)} ₴
                </span>
                <button className="btn-delete" onClick={() => onDeleteTransaction(t.id)}>✕</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default History;