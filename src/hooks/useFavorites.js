import { useState } from "react";

// Custom React hook to manage favorite status for a list of items (e.g., stocks)
// Params:
//   - initialItems: array of items with a 'favorite' property
// Returns:
//   - items: current state of the items array
//   - toggleFavorite: function to toggle the 'favorite' property for an item by index
export function useFavorites(initialItems) {
  const [items, setItems] = useState(initialItems);

  // Toggles the 'favorite' status of the item at the given index
  const toggleFavorite = (index) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, favorite: !item.favorite } : item
      )
    );
  };

  return [items, toggleFavorite];
}
