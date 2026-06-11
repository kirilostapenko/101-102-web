import React from 'react';

function Overview({ transactions }) {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;
  
  const budgetLimit = 10000; 
  const expensePercentage = Math.min((expense / budgetLimit) * 100, 100);

  return (
    <div>
      <div className="overview-cards">
        <div className="card balance">
          <h3>Поточний Баланс</h3>
          <p>{balance.toFixed(2)} ₴</p>
        </div>
        <div className="card income">
          <h3>Усі Доходи</h3>
          <p>+{income.toFixed(2)} ₴</p>
        </div>
        <div className="card expense">
          <h3>Усі Витрати</h3>
          <p>-{expense.toFixed(2)} ₴</p>
        </div>
      </div>

      <div className="budget-progress">
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Використання ліміту витрат (Ліміт: {budgetLimit} ₴)</span>
          <span>{expensePercentage.toFixed(1)}%</span>
        </div>
        <div className="progress-bar-container">
          <div 
            className="progress-bar" 
            style={{ 
              width: `${expensePercentage}%`,
              backgroundColor: expensePercentage >= 90 ? '#e74c3c' : expensePercentage >= 70 ? '#f39c12' : '#3498db'
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default Overview;