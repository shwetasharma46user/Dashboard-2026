import { useState } from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Profile from "./pages/Portfolio";
import Dashboard, {
  initialStockItems as stockItems,
} from "./components/Dashboard";
import Portfolio from "./pages/Portfolio";
import Trading from "./pages/Trading";
import Research from "./pages/Research";
import Wallet from "./pages/Wallet";
import Reporting from "./pages/Reporting";
import Tutorial from "./pages/Tutorial";
import Home from "./pages/Home";

/**
 * Main App component that manages global state and layout for the dashboard application.
 * - Handles notifications, stock search/filter, favorite toggling, and routing.
 */
function App() {
  // State for notifications count (displayed in the header)
  const [notifications, setNotifications] = useState(4);
  // State to hold the filtered list of stocks (for search and favorite toggling)
  const [filteredStocks, setFilteredStocks] = useState(stockItems);
  // Fields to search in each stock item
  const SEARCH_FIELDS = ["stockTitle", "currentValue", "stockSymbol", "change"];

  /**
   * Handles search input from the Header component.
   * Called whenever the user submits a search query.
   * Converts the query to lowercase for case-insensitive matching.
   * Filters the original stockItems array, checking if ANY of the fields
   * defined in SEARCH_FIELDS contain the search query as a substring.
   * The filtered result is set as the new state for filteredStocks, which updates the Dashboard.
   */
  function handleHeaderSearch(query) {
    const lowerQuery = query.toLowerCase();
    setFilteredStocks(
      stockItems.filter((stock) =>
        SEARCH_FIELDS.some((field) =>
          String(stock[field]).toLowerCase().includes(lowerQuery)
        )
      )
    );
  }

   /**
   * Handles toggling the favorite status of a stock card.
   * Called when the user clicks the star icon on a StockCard.
   * Receives the index of the stock to toggle.
   * Updates the filteredStocks state by mapping over the previous array:
   *   - If the current index matches the clicked index, toggles the 'favorite' property (true/false)
   *   - Otherwise, leaves the item unchanged
   * Ensures only the selected stock's favorite status is updated, and the UI re-renders accordingly.
   */
  function handleToggleFavorite(index) {
    setFilteredStocks((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, favorite: !item.favorite } : item
      )
    );
  }

  return (
    <BrowserRouter>
      {/* Main app layout */}
      <div className="flex flex-col w-full h-screen bg-[#F7F6F9]">
        {/* Header with dynamic username, notifications, and search handler */}
        <Header
          username="Alex"
          notifications={notifications}
          pageTitle="Fox 2"
          onSearch={handleHeaderSearch}
        />
        <div className="flex size-full h-[calc(100dvh-88px)]  overflow-auto">
          {/* Sidebar navigation */}
          <Sidebar />
          <div className="flex-1 overflow-auto size-full [scrollbar-width:none]">
            {/* Define routes for the application */}
            <Routes>
              {/* Layout route for nested components */}
              <Route element={<Layout />}>
                {/* Home route - displays Dashboard with stock items */}
                <Route
                  index
                  element={
                    <Home
                      onSearch={handleHeaderSearch}
                      stockItems={filteredStocks}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  }
                />
                {/* Portfolio route - displays user portfolio information */}
                <Route path="portfolio" element={<Portfolio />} />
                {/* Trading route - displays trading and market info */}
                <Route path="trading" element={<Trading />} />
                {/* Research route - displays research portal */}
                <Route path="research" element={<Research />} />
                {/* Wallet route - displays wallet and transfer/pay */}
                <Route path="wallet" element={<Wallet />} />
                {/* Reporting route - displays reporting and transactions */}
                <Route path="reporting" element={<Reporting />} />
                {/* Tutorial route - displays tutorials */}
                <Route path="tutorial" element={<Tutorial />} />
              </Route>
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

/**
 * Layout component for nested routing.
 * Renders child routes using <Outlet />.
 */
function Layout() {
  return <Outlet />;
}

export default App;
