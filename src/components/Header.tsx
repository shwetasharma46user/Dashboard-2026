import React, { useState } from "react";
import ProfileIcon from "../assets/images/profile-icon.svg";
import SearchIcon from "../assets/icons/search-icon.svg";
import NotificationIcon from "../assets/icons/notification-icon.svg";

interface HeaderProps {
  username ?: string;
  notifications ?: number;
  pageTitle ?: string;
  onSearch ?: (query: string) => void;
}

// Header component displays the top navigation bar with page title, user greeting, notifications, and search bar.
// Props:
//   - username: string, name of the user to greet
//   - notifications: number, count of unread notifications
//   - pageTitle: string, title of the current page
//   - onSearch: function, callback for search input
function Header({
  username = "Matt",
  notifications = 6,
  pageTitle = "Foxstocks",
  onSearch,
}: HeaderProps ) {
  // State for the search input value
  const [search, setSearch] = useState("");

  // Handle search form submission
  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(search);
    if (onSearch) {
      onSearch(search);
      setSearch(""); // Clear search after submit
    }
  };
  return (
    <>
      {/* Header container with sticky positioning */}
      <header className="sticky top-0 flex items-center justify-start px-4 py-5 bg-white h-22">
        {/* Page Title section */}
        <div className="min-w-44 lg:min-w-79">
          <h6 className="text-lg xl:text-2xl font-medium">{pageTitle}</h6>
        </div>
        <div className="flex max-md:flex-col md:items-center md:justify-between md:gap-4 pl-2 xl:pl-5 flex-1">
          {/* User greeting */}
          <div>
            <h6 className="text-lg xl:text-2xl font-medium">
              Hello {username},
            </h6>
          </div>
          <div className="flex items-center justify-end gap-2 lg:gap-4">
            {/* Search bar */}
            <form onSubmit={handleSearchSubmit}>
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search for stocks and more"
                  className="md:w-50 lg:w-60 xl:w-[344px] h-10 pl-9 lg:pl-12 pr-4 bg-[var(--color-search-bg)] placeholder:text-[var(--color-text)] text-sm text-[var(--color-text)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] flex-1"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {/* Search icon inside input */}
                <img
                  src={SearchIcon}
                  alt="search"
                  className="absolute size-6 top-2 left-2 lg:left-4"
                />
              </div>
            </form>
            {/* Notification badge */}
            <div className="relative">
              <img
                src={NotificationIcon}
                alt="NotificationIcon"
                className="size-6 rounded-full"
              />
              {/* Show notification count if any */}
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-[var(--color-accent-red)] text-white text-xs rounded-full px-1.5 py-0.5">
                  {notifications}
                </span>
              )}
            </div>
            {/* Profile Icon */}
            <div className="relative">
              <img
                src={ProfileIcon}
                alt="profile"
                className="size-10 mon-w-10 rounded-full border-2 border-[var(--color-primary)]"
              />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
