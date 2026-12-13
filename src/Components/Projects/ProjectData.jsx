const GH = 'https://github.com/akrisht2805';

export const data = [
    {
        'id': 1,
        'projectName': 'Deploy React Apps',
        'tagline': 'A Vercel-style deployment platform',
        'description': [
            "Upload service clones a GitHub repo with JGit, uploads its files to AWS S3 and queues a build job in Redis.",
            "Deploy service consumes the Redis build queue, pulls the source from S3 and runs the npm install and build steps.",
            "React front end to submit a repository URL and start a deployment.",
        ],
        'tech': ['Java', 'Spring Boot', 'Redis', 'AWS S3', 'JGit', 'React'],
        'gitHubLink': `${GH}/Deploy-React-Apps`,
    },
    {
        'id': 2,
        'projectName': 'PulseReviewScraper',
        'tagline': 'SaaS product review scraper',
        'description': [
            "Spring Boot service that scrapes G2 reviews for a company within a date range and returns structured JSON.",
            "Uses Selenium WebDriver to handle JavaScript-rendered pages.",
            "Built so new sources such as Capterra or Trustpilot can be added easily.",
        ],
        'tech': ['Java', 'Spring Boot', 'Selenium', 'REST'],
        'gitHubLink': `${GH}/ReviewScrapper`,
    },
    {
        'id': 3,
        'projectName': 'Expense Tracker API',
        'tagline': 'Expense management REST API',
        'description': [
            "User registration and login, plus full CRUD for expenses with category, amount and date.",
            "Totals by date range, category summaries and monthly expense reports.",
            "Global exception handling and service-layer unit tests with JUnit and Mockito.",
        ],
        'tech': ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'JUnit', 'Mockito'],
        'gitHubLink': `${GH}/Expense-Tracker`,
    },
    {
        'id': 4,
        'projectName': 'Hospital Management API',
        'tagline': 'Patients, doctors and appointment booking',
        'description': [
            "REST API to register and manage patients and list doctors by specialization.",
            "Shows a doctor's free time slots for a date and books appointments only when the slot is available.",
            "Layered controller, service and repository design with DTOs and a global exception handler.",
        ],
        'tech': ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'Lombok'],
        'gitHubLink': `${GH}/HospitalManagement`,
    },
    {
        'id': 5,
        'projectName': 'Library Management System',
        'tagline': 'Library backend in Go',
        'description': [
            "Backend application with CRUD operations for users and books.",
            "Uses MySQL for data storage and retrieval.",
        ],
        'tech': ['Go', 'MySQL', 'REST'],
        'gitHubLink': `${GH}/A-Library-Application`,
    },
    {
        'id': 6,
        'projectName': 'Portfolio',
        'tagline': 'This website',
        'description': [
            "Responsive personal site built with reusable React components.",
            "Styled with Tailwind CSS and self-hosted fonts, with a working contact form through EmailJS.",
        ],
        'tech': ['React', 'Tailwind CSS', 'Vite'],
        'gitHubLink': `${GH}/my_portfolio`,
    },
]
