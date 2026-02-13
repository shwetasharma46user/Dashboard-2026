import MoreIcon from "../assets/icons/more-icon.svg";
import StockCard from "./StockCard";
import NVDAIcon from "../assets/images/nvda.svg";
import ChartIcon from "../assets/images/chart-icon.svg";
import TESLAIcon from "../assets/images/tesla.svg";
import ArrowIcon from "../assets/icons/arrow-icon.svg";
import { useState } from "react";

// Example stock items for the balance card (could be replaced with props or fetched data)
export const initialStockItems = [
  {
    stockTitle: "Tesla Inc",
    stockSymbol: "TSLA",
    currentValue: "$177.90",
    investedValue: "$29.00",
    change: "+17.63",
    icon: TESLAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#A6F7E2",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-green)",
    favorite: false,
  },
  {
    stockTitle: "Tesla Inc",
    stockSymbol: "TSLA",
    currentValue: "$177.90",
    investedValue: "$29.00",
    change: "+17.63",
    icon: TESLAIcon,
    chartIcon: ChartIcon,
    backgroundColor: "#A6F7E2",
    color: "var(--stock-text-black)",
    changeColor: "var(--color-accent-green)",
    favorite: false,
  },
];

/**
 * BalanceCard component displays a summary card with balance, invested value,
 * a list of top stocks, and a button to toggle overflow scrolling.
 */
function BalanceCard() {
  // Dummy handler for favorite toggle
  const handleToggleFavorite = () => {};

  // State to control overflow (scroll) for the stocks list
  const [isOverflowEnabled, setIsOverflowEnabled] = useState(false);

  // State for stock items (could be updated for editable invested value, etc.)
  const [stockItems, setStockItems] = useState(initialStockItems);

  return (
    <>
      {/* Main card container with gradient border and background */}

      <div
        className={`group relative size-full bg-white rounded-lg before:rounded-lg xl:max-w-[340px] max-h-[436px] before:hidden hover:before:block before:content-[''] before:absolute before:inset-0 before:[background:linear-gradient(320deg,#6425FE,#2e77df,#c438c8)_border-box] before:[mask:linear-gradient(#fff_0_0)_padding-box,linear-gradient(#fff_0_0)] before:size-full before:border before:border-transparent before:![-webkit-mask-composite:xor] before:[mask-composite:exclude] after:content-[''] after:absolute after:bottom-4 after:inset-x-1 after:bg-[linear-gradient(180deg,#FFFFFF_45.16%,rgba(255,255,255,0.263627)170.16%,rgba(255,255,255,0)170.16%)] after:h-[70px] after:w-[98%] after:z-5 [scrollbar-width:none] ${isOverflowEnabled ? "overflow-auto after:hidden" : "overflow-hidden"}`}
      >
        <div className={`relative flex flex-col gap-5 px-3 py-5 h-full`}>
          {/* Balance section */}
          <div className="flex flex-col items-start gap-2.5">
            <h3 className="text-xs font-normal">Balance</h3>
            <div className="flex items-center justify-between gap-2 w-full">
              <div className="bg-[var(--color-primary)] text-white px-5 py-4 rounded-lg flex-1">
                <h5 className="text-lg/6">$14,032.56</h5>
              </div>
              <div className="bg-[var(--balance-text-bg)] px-2 py-4 rounded-lg">
                <h6 className="text-sm/6 text-[var(--stock-text-black)] font-medium readex-font">
                  5.63%
                </h6>
              </div>
            </div>
          </div>
          {/* Invested section with input and more options icon */}
          <div className="flex flex-col items-start gap-2.5">
            <h3 className="text-xs font-normal">Invested</h3>
            <div className="relative flex items-center justify-between gap-2 w-full">
              <input
                type="text"
                className="bg-[var(--color-background)] text-white placeholder:text-white text-lg/6 px-5 py-4 rounded-lg flex-1"
                placeholder="$14,032.56"
              />
              <div className="absolute top-1/2 -translate-y-1/2 right-2 bg-[var(--color-primary)] p-2 rounded-lg">
                <img
                  src={MoreIcon}
                  alt="More options"
                  className="size-6 cursor-pointer"
                />
              </div>
            </div>
          </div>
          {/* Top Stocks list with optional overflow scroll */}
          <div
            className={` h-[calc(100%-200px)] [scrollbar-width:none] ${isOverflowEnabled ? "overflow-auto" : ""}`}
          >
            <h3 className="text-xs font-normal text-[var(--color-current-value)]">
              Top Stocks
            </h3>
            {initialStockItems.map((item, index) => (
              <StockCard
                key={index}
                item={item}
                onToggleFavorite={handleToggleFavorite}
                showFavorite={false}
                invested={true}
                background={false}
                cardClassName="!shadow-none hover:!scale-100 hover:!shadow-none"
              />
            ))}
          </div>
          {/* Sticky button at the bottom to toggle overflow */}
          <div
            className={`sticky bottom-3 inset-x-0 flex items-center justify-center gap-2 w-full z-9`}
          >
            <div
              className="flex items-center justify-center bg-[var(--color-primary)] size-11 rounded-lg cursor-pointer"
              onClick={() => setIsOverflowEnabled((prev) => !prev)}
            >
              <img
                src={ArrowIcon}
                alt="More options"
                className={`${isOverflowEnabled ? "rotate-180" : ""} cursor-pointer`}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BalanceCard;
