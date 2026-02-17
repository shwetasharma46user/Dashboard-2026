const features = [
  { name: 'Secure Wallet Management', description: 'Easily manage your cryptocurrency wallets with top-notch security features.' },
  { name: 'Fast Transfers', description: 'Transfer funds quickly and efficiently to other wallets or exchanges.' },
  { name: 'Payment Integration', description: 'Make payments directly from your wallet to merchants or service providers.' },
  { name: 'Multi-Currency Support', description: 'Support for a wide range of cryptocurrencies, allowing you to manage all your assets in one place.' },
  { name: 'User-Friendly Interface', description: 'Intuitive design that makes it easy for both beginners and experienced users to navigate and use the wallet features.' },
]

export default function Wallet() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Wallet Transfer Pay</h1>
      <p className="text-lg text-gray-700">
        This is the Wallet Transfer Pay page. Here you can manage your wallet, transfer funds, and make payments securely and efficiently.
      </p>
      <ul className="mt-4 space-y-2">
        {features.map((feature) => {
          return (
            <li>
              <strong className="text-blue-600">{feature.name}:</strong> {feature.description}
            </li>
          )}
        )}
      </ul>
    </div>
  )
}