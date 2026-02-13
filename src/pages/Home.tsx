// Home.jsx - main dashboard page for routing
import Dashboard from '../components/Dashboard';
// import type {StockItem} from '../components/Dashboard'
// If StockItem is the default export:
import type { StockItem } from '../components/Dashboard'

interface HomeProps {
  stockItems: StockItem[]; // Replace 'any' with your StockItem type if available
  onToggleFavorite: (index: number) => void
}

export default function Home({ stockItems, onToggleFavorite } : HomeProps) {
  return <Dashboard stockItems={stockItems} onToggleFavorite={onToggleFavorite} />;
}
