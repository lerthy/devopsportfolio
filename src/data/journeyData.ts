export interface Project {
  title: string
  description: string
  technologies: string[]
  challenges?: string[]
  url?: string
}

// Import for potential future use
export type { RecommendationLetter } from './recommendationsData'

export interface JourneyStop {
  id: string
  title: string
  location: string
  date?: string
  icon: string
  position: number // 0-100 percentage along timeline
  content: {
    description: string
    technologies?: string[]
    keyTakeaway?: string
    projects?: Project[]
    topics?: string[]
  }
}

export const journeyStops: JourneyStop[] = [
  {
    id: "prishtina",
    title: "University of Prishtina FSHMN | BSc Computer Science",
    location: "Prishtina",
    date: "2021 - 2026",
    icon: "graduation-cap",
    position: 10,
    content: {
      description: "BSc Computer Science, graduated 2026 (coursework: Java, databases & SQL, OOP, programming fundamentals)",
      technologies: ["Java", "Database", "SQL", "Object-Oriented Programming", "Programming Fundamentals"],
      keyTakeaway: "This is where I learned how computers really work",
    },
  },
  {
    id: "netherlands",
    title: "Hanze University | Exchange Program",
    location: "Netherlands",
    date: "2023",
    icon: "globe",
    position: 30,
    content: {
      description: "Exchange Program · Future of Technology and Society minor",
      topics: [
        "Technology & society",
        "Futures Literacy",
        "Scenario building",
        "CRISPR",
        "Emerging tech",
        "Design-based problem solving",
      ],
      keyTakeaway: "I learned to think long-term, globally, and beyond code",
    },
  },
  {
    id: "projects",
    title: "Academic & Personal Projects",
    location: "Projects",
    date: "2023 - Present",
    icon: "code",
    position: 50,
    content: {
      description: "Projects Phase",
      projects: [
        {
          title: "Appointly",
          description: "Appointment booking platform with UX focus",
          technologies: ["React", "Node.js", "Supabase", "MCP AI"],
          challenges: ["User experience design", "Real-time scheduling"],
          url: "https://appointly-ks.com/",
        },
        {
          title: "TeamDashboardWeb",
          description: "DevOps-style dashboard with CI/CD integration",
          technologies: ["Grafana", "Uptime Kuma", "Terraform", "Docker", "AWS CICD"],
          challenges: ["CI/CD pipeline setup", "Monitoring integration"],
          url: "https://github.com/lerthy/TeamDashboard",
        },
        {
          title: "SignalDesk",
          description: "Social-listening and reply-drafting workspace for insurance education, with a safety gate and no automatic sending",
          technologies: ["TypeScript", "Node.js", "Groq", "Netlify", "Render"],
          challenges: ["Enforcing safety rules at the API", "Fallback when the AI provider fails"],
          url: "https://signaldeskdemo.netlify.app",
        },
        {
          title: "PhytoFusion AI",
          description: "In-silico platform evaluating cross-species trait transfer between medicinal plants using CRISPR scenarios (EthnoHack, Track 2)",
          technologies: ["Python", "TypeScript", "CRISPR simulation"],
          url: "https://github.com/lerthy/PhytoFusion-AI",
        },
        {
          title: "KosovARi",
          description: "An augmented reality platform that highlights social and civic issues in Kosovo, allowing users to interact with digital content overlaid on real-world locations.",
          technologies: ["React", "Node.js", "Supabase", "AR Foundation", "Adobe Aero"],
          challenges: ["AR object placement and tracking", "Cross-platform performance optimization", "User interaction design"],
          url: "https://kosovar.netlify.app/",
        },
      ],
    },
  },
  {
    id: "startup",
    title: "DevOps / Full-Stack Developer | Bytefull",
    location: "Prishtina",
    date: "Nov 2023 - Aug 2025",
    icon: "rocket",
    position: 70,
    content: {
      description: "Built, deployed and maintained production-ready web applications; improved delivery workflows through automation and infrastructure management.",
      technologies: ["Full Stack", "AWS", "ECS Fargate", "Linux", "Grafana", "Uptime Kuma"],
      keyTakeaway: "From writing code → to running systems",
    },
  },
  {
    id: "polymathservices",
    title: "DevOps Engineer | Polymath Services",
    location: "Polymathservices",
    date: "Jan 2026 - Present",
    icon: "server",
    position: 82,
    content: {
      description: "Supported the phased migration of an on-premises .NET/IIS platform serving 400+ tenants to AWS; validated disaster recovery against 3-hour RTO / 30-minute RPO targets.",
      technologies: [
        "EC2",
        "RDS Custom",
        "EFS",
        "FSx for ONTAP",
        "Terraform",
        "Pulumi",
        "GitLab CI/CD",
        "GitHub Actions",
        "CloudWatch",
      ],
      keyTakeaway: "Migration, DR, IaC and CI/CD on a live multi-tenant platform",
    },
  },
  {
    id: "masters",
    title: "Master's Studies | University of Prishtina FSHMN",
    location: "Prishtina",
    date: "2026 - Present",
    icon: "graduation-cap",
    position: 92,
    content: {
      description: "Started my master's degree after graduating, alongside my DevOps work.",
      keyTakeaway: "Going deeper on theory while building on real infrastructure experience",
    },
  },
  {
    id: "next",
    title: "Where I'm Going",
    location: "Future",
    date: "2027+",
    icon: "compass",
    position: 100,
    content: {
      description: "Next Destination",
      topics: [
        "Deepen Kubernetes / EKS and GitOps in production",
        "Platform engineering & internal tooling",
        "AWS certifications",
        "Grow AWS User Group Kosova",
      ],
      keyTakeaway: "Build and run reliable cloud platforms, and keep the local AWS community growing.",
    },
  },
]


export type StopStatus = 'completed' | 'in-progress' | 'upcoming'

// Derived from the date so a stage can never say "Present" and "Completed" at once.
export const getStopStatus = (stop: JourneyStop): StopStatus =>
  stop.date?.includes('Present') ? 'in-progress' : stop.date?.includes('+') ? 'upcoming' : 'completed'

export const statusLabel: Record<StopStatus, string> = {
  completed: 'Completed',
  'in-progress': 'In progress',
  upcoming: 'Upcoming',
}
