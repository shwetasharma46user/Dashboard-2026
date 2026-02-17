const researchResources = [
  {
    title: 'Data Analysis Tools',
    description: 'Explore various tools and software for data analysis, including tutorials and guides.',
    link: '/data-analysis-tools'
  },
  {
    title: 'Market Research Reports',
    description: 'Access comprehensive market research reports and insights to stay informed about industry trends.',
    link: '/market-research-reports'
  },
  {
    title: 'Academic Journals',
    description: 'Browse through a collection of academic journals and papers relevant to your research interests.',
    link: '/academic-journals'
  },
  {
    title: 'Research Methodologies',
    description: 'Learn about different research methodologies and best practices for conducting effective research.',
    link: '/research-methodologies'
  },
]

export default function Research() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Research Portal</h1>
      <p className="text-lg text-gray-700">
        Welcome to the Research Portal. Here you can access a wide range of resources, articles, and tools to help you with your research and analysis.
      </p>
      <ul className="mt-4 space-y-2">
        {researchResources.map((link) => {
          return (
            <li key={link.title}>
              <a href={link.link} className="text-blue-600 hover:underline">
                {link.title}
              </a>
              <p className="text-gray-600">{link.description}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}