const reportingsLinks = [
  { name: 'Transaction History', href: '/reporting/transactions' },
  { name: 'Generate Report', href: '/reporting/generate' },
  { name: 'Financial Data', href: '/reporting/financial-data' },
]

export default function Reporting() {
  return <div className="p-8">
    <h1 className="text-3xl font-bold mb-6">Reporting & Transaction</h1>
    <p className="text-lg text-gray-700">
      This is the Reporting & Transaction page. Here you can view your transaction history, generate reports, and manage your financial data.
    </p>
    <ul className="mt-4 space-y-2">
      {reportingsLinks.map((link) => {
        return (
          <li key={link.name}>
            <a href={link.href} className="text-blue-600 hover:underline">
              {link.name}
            </a>
          </li>
        )
      })}
    </ul>
  </div>
}