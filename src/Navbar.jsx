import { Wallet } from "lucide-react";

function Navbar({ balance }) {
  return (
    <header className="navbar">
      <div className="nav-brand">
        <Wallet size={26} />
        <span>PocketTrack</span>
      </div>
      <div className="nav-balance">
        Balance: <strong>Rs. {balance.toLocaleString()}</strong>
      </div>
    </header>
  );
}

export default Navbar;