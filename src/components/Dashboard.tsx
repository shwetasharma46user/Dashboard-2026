import React from "react";
import NVDAIcon from "../assets/images/nvda.svg";
import ChartIcon from "../assets/images/chart-icon.svg";
import MoreIcon from "../assets/icons/more-icon.svg";
import StockCard from "./StockCard";
import BalanceCard from "./BalanceCard";

// List of initial stock items with their details (used as default data)
export const initialStockItems = [
  {
    stockTitle: "Nvidia",
    stockSymbol: "NVDA",
    currentValue: "$203.65",
    change: "+2.5%",
    icon: NVDAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#A6F7E2",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-green)",
    favorite: false,
  },
  {
    stockTitle: "Apple",
    stockSymbol: "AAPL",
    currentValue: "$150.00",
    change: "+1.2%",
    icon: NVDAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#B79BFF",
    color: "var(--stock-text-white)",
    changeColor: "var(--color-accent-red)",
    favorite: true,
  },
  {
    stockTitle: "Tesla",
    stockSymbol: "TSLA",
    currentValue: "$720.00",
    change: "-0.5%",
    icon: NVDAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#F7E2A6",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-red)",
    favorite: false,
  },
  {
    stockTitle: "Amazon",
    stockSymbol: "AMZN",
    currentValue: "$3,200.00",
    change: "+3.0%",
    icon: NVDAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#C7FFA5",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-green)",
    favorite: false,
  },
  {
    stockTitle: "Google",
    stockSymbol: "GOOGL",
    currentValue: "$2,800.00",
    change: "+1.5%",
    icon: NVDAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#F7A6E2",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-green)",
    favorite: false,
  },
  {
    stockTitle: "Microsoft",
    stockSymbol: "MSFT",
    currentValue: "$300.00",
    change: "+0.8%",
    icon: NVDAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#A6C7FF",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-green)",
    favorite: false,
  },
  {
    stockTitle: "Meta",
    stockSymbol: "META",
    currentValue: "$250.00",
    change: "+2.0%",
    icon: NVDAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#FFB79B",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-green)",
    favorite: false,
  },
  {
    stockTitle: "Netflix",
    stockSymbol: "NFLX",
    currentValue: "$500.00",
    change: "-1.0%",
    icon: NVDAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#A6F7FF",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-red)",
    favorite: false,
  },
  {
    stockTitle: "Adobe",
    stockSymbol: "ADBE",
    currentValue: "$450.00",
    change: "+1.8%",
    icon: NVDAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#FFB7A6",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-green)",
    favorite: false,
  },
  {
    stockTitle: "Salesforce",
    stockSymbol: "CRM",
    currentValue: "$220.00",
    change: "+0.5%",
    icon: NVDAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#A6FFA5",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-green)",
    favorite: false,
  },
  {
    stockTitle: "Zoom",
    stockSymbol: "ZM",
    currentValue: "$350.00",
    change: "+2.2%",
    icon: NVDAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#FFB7C7",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-green)",
    favorite: false,
  },
  {
    stockTitle: "Spotify",
    stockSymbol: "SPOT",
    currentValue: "$180.00",
    change: "+1.0%",
    icon: NVDAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#A6F7C7",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-green)",
    favorite: false,
  },
];

export interface StockItem {
  stockTitle: string;        // Name of the stock (e.g., "Nvidia")
  stockSymbol: string;       // Stock ticker symbol (e.g., "NVDA")
  currentValue: string;      // Current value of the stock (e.g., "$203.65")
  change: string;            // Percentage or value change (e.g., "+2.5%")
  icon: string;              // Path to the stock's icon image
  chartIcon: string;         // Path to the chart icon image
  backgroundColor: string;   // Card background color
  color: string;             // Text color for the card
  changeColor: string;       // Color for the change value (e.g., green/red)
  favorite: boolean;         // Whether the stock is marked as favorite
}

interface StockItems {
  stockItems: StockItem[];                        // Array of stock items to display
  onToggleFavorite: (index: number) => void;     // Handler to toggle favorite status by index
}
// Dashboard component displays a list of stock cards and handles empty state.
// Props:
//   - stockItems: array of stock objects to display
//   - onToggleFavorite: function to toggle favorite status for a stock
function Dashboard({ stockItems = [], onToggleFavorite }: StockItems) {
  // Check if there are no stocks to display
  const noResults = stockItems.length === 0;

  return (
    <div className="flex-1 flex flex-col py-2 px-6 xl:px-10 w-full">
      <h2 className="text-base">My Stocks</h2>
      {/* Card container with horizontal scroll and gradient overlay */}
      <div className="relative top-0 z-10 bg-white p-3 w-full rounded-lg mt-4 overflow-hidden after:content-[''] after:w-30 after:h-full after:bg-[linear-gradient(281.38deg,#FFFFFF_34.16%,rgba(255,255,255,0)92.04%)] after:absolute after:right-0 after:top-0 after:z-10">
        <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] pr-10">
          {/* Show message if no stocks found, otherwise render StockCard for each item */}
          {noResults ? (
            <div className="flex flex-col items-center justify-center w-full h-40 text-gray-400">
              <span className="text-2xl font-semibold">No stocks found</span>
              <span className="text-sm">Try a different search term.</span>
            </div>
          ) : (
            stockItems.map((item: StockItem, index: number) => (
              <StockCard
                key={index}
                item={item}
                onToggleFavorite={() => onToggleFavorite(index)}
                invested={false}
              />
            ))
          )}
        </div>
      </div>
      {/* Grid of BalanceCard components below the stock cards */}
      <div className="flex-1 grid md:grid-cols-2 xl:grid-cols-3 items-center justify-start gap-3 xl:gap-5 mt-4">
        <BalanceCard />
        <BalanceCard />
        <BalanceCard />
      </div>
    </div>
  );
}

export default Dashboard;
