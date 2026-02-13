import React from "react";
import StarIcon from "./StarIcon";

/**
 * Props for StockCard component:
 * - item: Object containing stock details (title, symbol, value, etc.)
 * - onToggleFavorite: Function to toggle the favorite status of the stock
 * - showFavorite: If true, shows the favorite (star) icon (default: true)
 * - invested: If true, displays the invested value section
 * - background: If true, applies the card background color (default: true)
 * - cardClassName: Additional class names for the card container
 */
interface StockCardProps {
  item: any;
  onToggleFavorite: () => void;
  showFavorite?: boolean;
  invested?: boolean;
  background?: boolean;
  cardClassName?: string;
}

/**
 * StockCard component displays information about a single stock item.
 * Shows favorite star, stock icon, title, symbol, change, current value,
 * invested value (optional), and a mini chart.
 */
function StockCard({
  item,
  onToggleFavorite,
  showFavorite = true,
  invested,
  background = true,
  cardClassName = "",
}: StockCardProps) {
  return (
    <>
      {/* Card container with animation and hover effects */}
      <div
        className={`relative flex flex-col gap-4 py-4 px-3 rounded-lg shadow-sm transition-transform duration-200 hover:scale-101 hover:shadow-xl animate-fadeIn cursor-pointer min-w-[206px] ${cardClassName}`}
        style={{
          backgroundColor: background ? item.backgroundColor : undefined, // Dynamic background color
          color: item.color, // Dynamic text color
          opacity: 0, // Used for fade-in animation
        }}
      >
        {/* Favorite Star (clickable) */}
        {showFavorite && (
          <span
            onClick={onToggleFavorite}
            title={item.favorite ? "Unfavorite" : "Favorite"}
            className="cursor-pointer absolute right-0 top-0.5 p-1 pt-0.5 bg-black/50 rounded-full hover:bg-black/70 transition-colors duration-200 z-20 flex items-center justify-center size-5 active:scale-125"
            aria-label={item.favorite ? "Unfavorite" : "Favorite"}
          >
            {/* StarIcon shows filled or outlined star based on favorite status */}
            <StarIcon filled={item.favorite} />
          </span>
        )}

        {/* Stock Info Row: Icon, Title, Symbol, Change */}
        <div className="flex items-center justify-between w-full pt-1">
          <div className="flex items-center gap-1">
            {/* Stock logo/icon */}
            <img src={item.icon} alt={item.stockTitle} className="size-6" />
            <span className="text-sm font-medium">{item.stockTitle}</span>
          </div>
          <div className="flex flex-col items-center gap-0 text-xs">
            <div>{item.stockSymbol}</div>
            {/* Change percentage, color-coded */}
            <span style={{ color: item.changeColor }}>{item.change}</span>
          </div>
        </div>

        {/* Value & Chart Row */}
        <div className="flex items-center justify-between">
          {invested && (
            <div>
              <div className="text-xs text-[var(--color-current-value)]">
                Invested Value
              </div>
              <span className="text-lg">{item.investedValue}</span>
            </div>
          )}
          <div>
            <div className="text-xs text-[var(--color-current-value)]">
              Current Value
            </div>
            <span className="text-lg">{item.currentValue}</span>
          </div>
          <div className="flex items-center gap-2 ">
            {/* Mini chart image */}
            <img
              src={item.chartIcon}
              alt={item.stockTitle}
              className="h-9.5 w-24"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default StockCard;
