import React from "react";
import DashboardIcon from "../assets/icons/dashboard-icon.svg";
import PortfolioIcon from "../assets/icons/portfolio-icon.svg";
import TradingIcon from "../assets/icons/tranding-icon.svg";
import ResearchIcon from "../assets/icons/research-icon.svg";
import WalletIcon from "../assets/icons/wallet-icon.svg";
import ReportingIcon from "../assets/icons/transaction-icon.svg";
import TutorialIcon from "../assets/icons/tutorial-icon.svg";
import LogoutIcon from "../assets/icons/logout-icon.svg";
import { Link, useLocation } from "react-router-dom";

// List of sidebar navigation links with their labels and icons
const sidebarLinks = [
  { label: "Dashboard", icon: DashboardIcon, url: "/" },
  { label: "Portfolio", icon: PortfolioIcon, url: "/portfolio" },
  { label: "Trading & Market", icon: TradingIcon, url: "/trading" },
  { label: "Research Portal", icon: ResearchIcon, url: "/research" },
  { label: "Wallet Transfer Pay", icon: WalletIcon, url: "/wallet" },
  { label: "Reporting & Transaction", icon: ReportingIcon, url: "/reporting" },
  { label: "Tutorial", icon: TutorialIcon, url: "/tutorial" },
  { label: "Logout", icon: LogoutIcon, url: "/" },
];

// Sidebar component renders the vertical navigation menu
function Sidebar() {
  const location = useLocation();

  return (
    <>
      {/* Sidebar container with scroll and shadow */}
      <aside className="w-48 lg:w-79 min-w-48 lg:min-w-79 h-[calc(100dvh-88px)] overflow-auto [scrollbar-width:none] bg-white shadow-md px-3 lg:px-4">
        <div className="flex flex-col items-start size-full text-[var(--color-text)] font-medium text-xs lg:text-sm xl:text-base">
          <h6>User Panel</h6>
          <nav className="py-4 size-full">
            <ul className="flex flex-col space-y-2 xl:space-y-4 h-full">
              {/* Render each sidebar link dynamically */}
              {sidebarLinks.map((link, idx) => {
                const isActive = location.pathname === link.url;
                return (
                  <li key={idx} className={`flex w-full last:mt-auto`}>
                    <Link
                      to={link.url}
                      className={`flex items-center px-2 lg:px-5 py-2 xl:py-3 w-full rounded-lg hover:bg-[var(--color-sidebar-bg)] hover:text-[var(--color-sidebar-text)] ${isActive ? "bg-[var(--color-sidebar-bg)] text-[var(--color-primary)] font-semibold" : "text-[var(--color-text)]"}`}
                    >
                      <img
                        src={link.icon}
                        alt={link.label}
                        className="max-lg:size-6 inline-block mr-2"
                      />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
