// Portfolio.tsx - Portfolio page displaying user projects

// Array of portfolio projects with name and URL
// Each object contains:
//   - name: Display text for the project
//   - url: Link destination (currently using '#' as placeholder)
const portfolioLinks = [
  { name: 'Project 1: Personal Website', url: '#' },
  { name: 'Project 2: E-commerce App', url: '#' },
  { name: 'Project 3: Mobile Game', url: '#' },
  { name: 'Project 4: Open Source Contributions', url: '#' },
  { name: 'Project 5: Data Visualization Dashboard', url: '#' },
  { name: 'Project 6: Machine Learning Model', url: '#' },
]

// Portfolio component - displays a list of projects with clickable links
export default function Portfolio() {
  return (
    // Main container with padding using Tailwind
    <div className="p-8">
      {/* Page heading */}
      <h1 className="text-3xl font-bold mb-6">My Portfolio</h1>
      
      {/* Unordered list with spacing between items */}
      <ul className="space-y-3">
        {/* 
          Loop through each portfolio link and create a list item
          map() converts each link object into JSX elements
          Returns: Array of <li> elements
        */}
        {portfolioLinks.map((link) => (
          // List item - key must be unique (using link.name)
          <li key={link.name}>
            {/* 
              Clickable link that:
              - Navigates to link.url
              - Shows project name as text
              - Has blue color with underline on hover
            */}
            <a
              href={link.url}
              className="text-blue-600 hover:underline"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
