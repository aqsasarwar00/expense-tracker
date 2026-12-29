import { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import Navbar from "./Navbar";
import SummaryCards from "./SummaryCards";
import ExpenseForm from "./ExpenseForm";
import TransactionList from "./TransactionList";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState("web"); // "web" | "mobile"
  const [mobileTab, setMobileTab] = useState("home"); // "home" | "add" | "history"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [authError, setAuthError] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user) {
      setTransactions([]);
      return;
    }
    const q = query(
      collection(db, "transactions"),
      where("uid", "==", user.uid),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setTransactions(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [user]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthError("");
    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const handleAdd = async (tx) => {
    if (!user) return;
    await addDoc(collection(db, "transactions"), {
      ...tx,
      uid: user.uid,
      createdAt: Date.now(),
    });
    setMobileTab("home");
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "transactions", id));
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);
  const balance = income - expense;
  const filtered = transactions.filter((t) =>
    filter === "all" ? true : t.type === filter
  );

  if (!user) {
    return (
      <div className="auth-wrapper">
        <div className="phone-frame">
          <div className="mobile-appbar">PocketTrack Login</div>
          <form className="auth-form" onSubmit={handleAuth}>
            <h3>{isSignup ? "Create Account" : "Sign In"}</h3>
            <input
              type="email"
              placeholder="Student Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password (6+ chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {authError && <p className="auth-error">{authError}</p>}
            <button type="submit" className="btn-submit">
              {isSignup ? "Sign Up" : "Login"}
            </button>
            <button
              type="button"
              className="link-btn"
              onClick={() => setIsSignup(!isSignup)}
            >
              {isSignup ? "Already have account? Login" : "New user? Sign Up"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <Navbar balance={balance} />
      <div className="mode-bar">
        <button
          className={mode === "web" ? "active" : ""}
          onClick={() => setMode("web")}
        >
          Web View (React + Vite)
        </button>
        <button
          className={mode === "mobile" ? "active" : ""}
          onClick={() => setMode("mobile")}
        >
          Mobile Screens View
        </button>
        <button onClick={() => signOut(auth)}>Logout ({user.email})</button>
      </div>

      {mode === "web" ? (
        <main className="container">
          <SummaryCards balance={balance} income={income} expense={expense} />
          <div className="main-grid">
            <ExpenseForm onAdd={handleAdd} />
            <TransactionList
              transactions={filtered}
              filter={filter}
              setFilter={setFilter}
              onDelete={handleDelete}
            />
          </div>
        </main>
      ) : (
        <div className="mobile-stage">
          <div className="phone-frame">
            <div className="mobile-appbar">
              <span>PocketTrack</span>
              <small>{mobileTab.toUpperCase()}</small>
            </div>
            <div className="mobile-body">
              {mobileTab === "home" && (
                <>
                  <SummaryCards
                    balance={balance}
                    income={income}
                    expense={expense}
                  />
                  <TransactionList
                    transactions={filtered.slice(0, 5)}
                    filter={filter}
                    setFilter={setFilter}
                    onDelete={handleDelete}
                  />
                </>
              )}
              {mobileTab === "add" && <ExpenseForm onAdd={handleAdd} />}
              {mobileTab === "history" && (
                <TransactionList
                  transactions={filtered}
                  filter={filter}
                  setFilter={setFilter}
                  onDelete={handleDelete}
                />
              )}
            </div>
            <nav className="mobile-bottom-nav">
              <button onClick={() => setMobileTab("home")}>Home</button>
              <button onClick={() => setMobileTab("add")}>Add</button>
              <button onClick={() => setMobileTab("history")}>History</button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}