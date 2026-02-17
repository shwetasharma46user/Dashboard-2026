const tutorials = [
  {
    title: 'Getting Started with Programming',
    description: 'A beginner-friendly tutorial to help you get started with programming, covering basic concepts and languages.',
    link: '/getting-started-programming'
  },
  {
    title: 'Web Development Guide',
    description: 'Learn the fundamentals of web development, including HTML, CSS, JavaScript, and popular frameworks.',
    link: '/web-development-guide'
  },
  {
    title: 'Data Science Tutorials',
    description: 'Explore tutorials on data science topics such as machine learning, data visualization, and statistical analysis.',
    link: '/data-science-tutorials'
  },
  {
    title: 'Cybersecurity Basics',
    description: 'Understand the basics of cybersecurity and how to protect yourself online with this comprehensive guide.',
    link: '/cybersecurity-basics'
  },
]

export default function Tutorial() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Tutorials & Guides</h1>
      <p className="text-lg text-gray-700">
        This is the Tutorials & Guides page. Here you can find a variety of tutorials and guides to help you learn new skills and improve your knowledge in various topics.
      </p>
      <ul className="mt-4 space-y-2">
        {tutorials.map((tutorial) => {
          return (
            <li>
              <a href={tutorial.link} className="text-blue-600 hover:underline">
                {tutorial.title}
              </a>
              <p className="text-gray-600">{tutorial.description}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}