import React, { useState } from 'react';

function AddTransaction({ onAddTransaction, setPage }) {
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Їжа');

  const categories = {
    income: ['Зарплата', 'Фріланс', 'Подарунок', 'Інше'],
    expense: ['Їжа', 'Транспорт', 'Розваги', 'Комунальні', 'Інше']
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;

    const newTransaction = {
      id: Date.now(),
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toLocaleDateString()
    };

    onAddTransaction(newTransaction);
    setPage('overview');
  };

  const handleTypeChange = (e) => {
    const selectedType = e.target.value;
    setType(selectedType);
    setCategory(categories[selectedType][0]);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Тип транзакції</label>
        <select value={type} onChange={handleTypeChange}>
          <option value="expense">Витрата</option>
          <option value="income">Дохід</option>
        </select>
      </div>

      <div className="form-group">
        <label>Сума (₴)</label>
        <input 
          type="number" 
          step="0.01"
          placeholder="0.00" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)} 
          required
        />
      </div>

      <div className="form-group">
        <label>Категорія</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories[type].map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <button type="submit" className="btn-submit">Додати транзакцію</button>
    </form>
  );
}

export default AddTransaction;