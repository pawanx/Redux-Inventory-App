import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Inventory from "./pages/Inventory";
import RemovedItems from "./pages/RemovedItems";
import RemainingItems from "./pages/RemainingItems";
import AddNewItemForm from "./pages/AddNewItemForm";
function App() {
  return (
    <BrowserRouter>
      <div className="navbar navbar-expand-lg bg-body-tertiary">
        <nav className="container">
          <a className="navbar-brand" href="/">
            Inventory App
          </a>
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link to="/inventory" className="nav-link">
                Inventory
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/removedItems" className="nav-link">
                Removed Items
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/remainingItems" className="nav-link">
                Remaining Items
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Add New Items
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <Routes>
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/removedItems" element={<RemovedItems />} />
        <Route path="/remainingItems" element={<RemainingItems />} />
        <Route path="/" element={<AddNewItemForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
