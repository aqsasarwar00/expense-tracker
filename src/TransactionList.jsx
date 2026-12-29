import { Trash2 } from "lucide-react";

function TransactionList({ transactions, filter, setFilter, onDelete }) {
  return (
    <div className="transaction-section">
      <div className="list-header">
        <h3>Recent Transactions</h3>
        <div className="filter-buttons">
          {["all", "income", "expense"].map((item) => (
            <button
              key={item}
              className={`filter-btn ${filter === item ? "active" : ""}`}
              onClick={() => setFilter(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {transactions.length === 0 ? (
        <p className="empty-msg">No transactions found. Add one to get started!</p>
      ) : (
        <ul className="transaction-list">
          {transactions.map((t) => (
            <li key={t.id} className={`transaction-item ${t.type}`}>
              <div className="item-info">
                <strong>{t.title}</strong>
                <span>
                  {t.category} • {t.date}
                </span>
              </div>
              <div className="item-actions">
                <span className={`amount ${t.type}`}>
                  {t.type === "income" ? "+" : "-"} Rs. {t.amount.toLocaleString()}
                </span>
                <button
                  className="btn-delete"
                  onClick={() => onDelete(t.id)}
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;