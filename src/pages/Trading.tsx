const tradingTools = [
  { name: 'TradingView', description: 'Advanced charting and analysis platform.' },
  { name: 'CoinGecko', description: 'Comprehensive cryptocurrency market data.' },
  { name: 'CryptoCompare', description: 'Real-time and historical cryptocurrency data.' },
  { name: 'Binance', description: 'Leading cryptocurrency exchange with a wide range of trading pairs.' },
  { name: 'Coinbase Pro', description: 'Professional trading platform with high liquidity.' },
  { name: 'Kraken', description: 'Secure and reliable cryptocurrency exchange with advanced trading features.' },
]

export default function Trading() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Trading & Market</h1>
      <p className="text-lg text-gray-700">
        This is the Trading & Market page. Here you can access trading tools, market data, and analysis to help you make informed trading decisions.
      </p>
      <ul className="mt-4 space-y-2">
        {tradingTools.map((tool) => {
          return (
            <li> 
              <strong className="text-blue-600">{tool.name}:</strong> {tool.description}
            </li>
          )
        })}
      </ul>
    </div>
  )
}