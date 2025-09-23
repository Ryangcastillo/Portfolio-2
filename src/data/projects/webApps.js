// Web Applications page datasets

export const webApplications = [
    {
      id: 1,
      title: "Procurement ROI Calculator",
      category: "Business Tools",
      description: "Interactive calculator helping businesses evaluate the return on investment of procurement initiatives with real-time calculations and downloadable reports.",
      purpose: "Enable procurement professionals to quickly assess the financial impact of process improvements, technology investments, and strategic sourcing initiatives.",
      features: [
        "Interactive input forms with validation",
        "Real-time ROI calculations",
        "Visual charts and graphs",
        "Downloadable PDF reports",
        "Scenario comparison tools",
        "Mobile-responsive design"
      ],
      techStack: {
        frontend: ["React", "Chart.js", "Tailwind CSS"],
        backend: ["Node.js", "Express"],
        tools: ["Vite", "PDF-lib", "Recharts"]
      },
      highlights: {
        users: "500+ calculations",
        performance: "< 2s load time",
        mobile: "100% responsive",
        accuracy: "99.9% calculation accuracy"
      },
      demoUrl: "#",
      codeUrl: "#",
      status: "Live",
      year: "2024",
      complexity: "Medium"
    },
    {
      id: 2,
      title: "Supplier Risk Assessment Tool",
      category: "Risk Management",
      description: "Comprehensive risk evaluation platform for assessing and scoring supplier risk across multiple dimensions with visual risk matrices and comparison tools.",
      purpose: "Provide procurement teams with a standardized, data-driven approach to evaluate supplier risk and make informed sourcing decisions.",
      features: [
        "Multi-criteria risk scoring",
        "Interactive risk matrix visualization",
        "Supplier comparison dashboard",
        "Historical risk tracking",
        "Automated risk alerts",
        "Export capabilities"
      ],
      techStack: {
        frontend: ["React", "D3.js", "Material-UI"],
        backend: ["Python", "FastAPI"],
        database: ["PostgreSQL"],
        tools: ["Docker", "Plotly"]
      },
      highlights: {
        users: "200+ assessments",
        accuracy: "95% risk prediction",
        features: "15+ risk factors",
        integration: "API-ready"
      },
      demoUrl: "#",
      codeUrl: "#",
      status: "Live",
      year: "2023",
      complexity: "High"
    },
    {
      id: 3,
      title: "Budget Variance Analysis Dashboard",
      category: "Financial Analytics",
      description: "Real-time dashboard for tracking and analyzing budget performance across departments with drill-down capabilities and automated alert systems.",
      purpose: "Give finance teams and department managers instant visibility into budget performance with actionable insights and early warning systems.",
      features: [
        "Real-time budget tracking",
        "Interactive drill-down charts",
        "Automated variance alerts",
        "Department comparisons",
        "Trend analysis",
        "Custom reporting"
      ],
      techStack: {
        frontend: ["React", "Recharts", "Ant Design"],
        backend: ["Node.js", "Express"],
        database: ["MongoDB"],
        tools: ["Socket.io", "Chart.js"]
      },
      highlights: {
        departments: "12 departments",
        updates: "Real-time",
        alerts: "Automated",
        accuracy: "99% data sync"
      },
      demoUrl: "#",
      codeUrl: "#",
      status: "Beta",
      year: "2023",
      complexity: "High"
    },
    {
      id: 4,
      title: "Data Quality Monitoring App",
      category: "Data Management",
      description: "Automated data quality monitoring system with trend analysis, notification systems, and comprehensive quality metrics tracking.",
      purpose: "Ensure data integrity across business systems by continuously monitoring quality metrics and alerting teams to potential issues.",
      features: [
        "Automated quality checks",
        "Real-time monitoring dashboard",
        "Quality trend analysis",
        "Email/SMS notifications",
        "Custom quality rules",
        "Historical reporting"
      ],
      techStack: {
        frontend: ["React", "TypeScript", "Chakra UI"],
        backend: ["Python", "Flask"],
        database: ["PostgreSQL", "Redis"],
        tools: ["Celery", "Pandas"]
      },
      highlights: {
        checks: "50+ quality rules",
        monitoring: "24/7 automated",
        accuracy: "99.9% uptime",
        alerts: "Real-time"
      },
      demoUrl: "#",
      codeUrl: "#",
      status: "Development",
      year: "2024",
      complexity: "High"
    },
    {
      id: 5,
      title: "NZX Market Analytics Dashboard",
      category: "Financial Analytics",
      description: "Real-time dashboard analyzing NZX market data with interactive charts, company performance metrics, and market sentiment indicators for investment decision support.",
      purpose: "Provide investors and financial analysts with comprehensive market insights, real-time data visualization, and predictive analytics for informed investment decisions.",
      features: [
        "Real-time NZX data integration",
        "Interactive market charts",
        "Company performance analytics",
        "Market sentiment indicators",
        "Portfolio tracking tools",
        "Export and reporting"
      ],
      techStack: {
        frontend: ["React", "D3.js", "TypeScript"],
        backend: ["Python", "FastAPI"],
        database: ["PostgreSQL", "Redis"],
        tools: ["Docker", "WebSocket"]
      },
      highlights: {
        companies: "200+ tracked",
        updates: "Real-time",
        accuracy: "99.9% data sync",
        users: "1000+ active users"
      },
      demoUrl: "#",
      codeUrl: "#",
      status: "Live",
      year: "2024",
      complexity: "High"
    },
    {
      id: 6,
      title: "Government Spend Transparency Tool",
      category: "Data Management",
      description: "Public-facing web application providing transparency into New Zealand government procurement spending with interactive visualizations and downloadable datasets.",
      purpose: "Enable public access to government spending data, promote transparency, and allow citizens to track how public funds are allocated across different agencies and categories.",
      features: [
        "Interactive spending visualizations",
        "Agency comparison tools",
        "Time-series spending analysis",
        "Downloadable datasets",
        "Search and filter capabilities",
        "Public API access"
      ],
      techStack: {
        frontend: ["React", "Chart.js", "Tailwind CSS"],
        backend: ["Python", "Flask"],
        database: ["PostgreSQL"],
        tools: ["Pandas", "OpenAPI"]
      },
      highlights: {
        datasets: "1000+ available",
        transparency: "Public access",
        updates: "Monthly refreshed",
        downloads: "5000+ monthly"
      },
      demoUrl: "#",
      codeUrl: "#",
      status: "Live",
      year: "2023",
      complexity: "High"
    }
  ]

export const webApplicationStats = [
  { id: 'apps', label: 'Applications', value: '6' },
  { id: 'liveApps', label: 'Live Apps', value: '4' },
  { id: 'mobile', label: 'Mobile Ready', value: '100%' },
  { id: 'uptime', label: 'Uptime', value: '99.9%' },
]
