import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";

function SummaryCards({ balance, income, expense }) {
  return (
    <div className="summary-grid">
      <div className="card card-balance">
        <div className="card-header">
          <span>Total Balance</span>
          <Wallet size={20} />
        </div>
        <h2>Rs. {balance.toLocaleString()}</h2>
      </div>

      <div className="card card-income">
        <div className="card-header">
          <span>Total Income</span>
          <ArrowDownLeft size={20} />
        </div>
        <h2>+ Rs. {income.toLocaleString()}</h2>
      </div>

      <div className="card card-expense">
        <div className="card-header">
          <span>Total Expense</span>
          <ArrowUpRight size={20} />
        </div>
        <h2>- Rs. {expense.toLocaleString()}</h2>
      </div>
    </div>
  );
}

export default SummaryCards;