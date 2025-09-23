// AI Agents page datasets

export const aiAgentProjects = [
    {
      id: 1,
      title: "Procurement Assistant Chatbot",
      category: "Conversational AI",
      description: "Intelligent chatbot automating vendor inquiries and procurement process guidance with natural language processing and document retrieval capabilities.",
      purpose: "Reduce response times for vendor inquiries and provide 24/7 support for procurement processes, freeing up human resources for strategic tasks.",
      capabilities: [
        "Natural language query processing",
        "Document retrieval and search",
        "Process workflow guidance",
        "Multi-language support",
        "Integration with procurement systems",
        "Escalation to human agents"
      ],
      technicalDetails: {
        llm: "OpenAI GPT-4",
        framework: "LangChain",
        vectorDb: "Pinecone",
        deployment: "Docker + Kubernetes",
        integration: "REST APIs"
      },
      metrics: {
        accuracy: 92,
        responseTime: "< 2 seconds",
        satisfaction: 88,
        automation: 75
      },
      businessImpact: {
        primary: "60% faster response times",
        metrics: [
          "24/7 availability",
          "75% query automation",
          "40 hours weekly time savings",
          "Improved vendor satisfaction"
        ]
      },
      technologies: ["OpenAI GPT-4", "LangChain", "React", "Node.js", "Pinecone", "Docker"],
      status: "Production",
      year: "2024",
      complexity: "High"
    },
    {
      id: 2,
      title: "Automated Report Generation Agent",
      category: "Document Automation",
      description: "AI agent that automatically generates comprehensive business reports from data sources with narrative generation and professional formatting.",
      purpose: "Eliminate manual report creation processes, ensure consistency in reporting, and enable real-time insights generation from multiple data sources.",
      capabilities: [
        "Multi-source data extraction",
        "Automated analysis and insights",
        "Natural language narrative generation",
        "Professional report formatting",
        "Scheduled report delivery",
        "Custom template support"
      ],
      technicalDetails: {
        llm: "OpenAI GPT-3.5 Turbo",
        dataProcessing: "Pandas + NumPy",
        reporting: "ReportLab + Jinja2",
        scheduling: "Apache Airflow",
        storage: "AWS S3"
      },
      metrics: {
        accuracy: 95,
        timeReduction: 85,
        consistency: 98,
        satisfaction: 91
      },
      businessImpact: {
        primary: "85% time reduction",
        metrics: [
          "Weekly automated reports",
          "Consistent formatting",
          "Real-time data insights",
          "Reduced human error"
        ]
      },
      technologies: ["Python", "OpenAI API", "Pandas", "ReportLab", "Apache Airflow", "AWS"],
      status: "Production",
      year: "2023",
      complexity: "Medium"
    },
    {
      id: 3,
      title: "Expense Approval Workflow Agent",
      category: "Process Automation",
      description: "Intelligent agent for expense claim processing with document analysis, policy compliance checking, and automated routing logic.",
      purpose: "Streamline expense approval processes, ensure policy compliance, and reduce manual review time while maintaining accuracy and audit trails.",
      capabilities: [
        "Receipt OCR and data extraction",
        "Policy compliance validation",
        "Intelligent routing logic",
        "Anomaly detection",
        "Approval workflow automation",
        "Audit trail generation"
      ],
      technicalDetails: {
        ocr: "Google Cloud Vision API",
        ruleEngine: "Python Rules Engine",
        workflow: "Temporal.io",
        storage: "PostgreSQL",
        monitoring: "Prometheus"
      },
      metrics: {
        accuracy: 94,
        processing: "< 30 seconds",
        compliance: 99,
        automation: 80
      },
      businessImpact: {
        primary: "80% process automation",
        metrics: [
          "30-second processing time",
          "99% policy compliance",
          "Reduced approval delays",
          "Complete audit trails"
        ]
      },
      technologies: ["Python", "Google Cloud Vision", "Temporal.io", "PostgreSQL", "FastAPI"],
      status: "Pilot",
      year: "2024",
      complexity: "High"
    },
    {
      id: 4,
      title: "Multi-Agent Data Pipeline Orchestration",
      category: "Agent Orchestration",
      description: "Coordinated system of AI agents managing complex data processing tasks with task distribution, error handling, and result aggregation.",
      purpose: "Enable scalable, fault-tolerant data processing through intelligent agent coordination, reducing manual intervention and improving reliability.",
      capabilities: [
        "Dynamic task distribution",
        "Agent health monitoring",
        "Automatic error recovery",
        "Load balancing",
        "Result aggregation",
        "Performance optimization"
      ],
      technicalDetails: {
        orchestration: "CrewAI",
        containerization: "Docker Swarm",
        monitoring: "Grafana + Prometheus",
        messageQueue: "Redis",
        database: "MongoDB"
      },
      metrics: {
        reliability: 99.5,
        scalability: "10x throughput",
        efficiency: 90,
        recovery: "< 5 minutes"
      },
      businessImpact: {
        primary: "10x processing throughput",
        metrics: [
          "99.5% system reliability",
          "Automatic error recovery",
          "Scalable architecture",
          "Reduced operational overhead"
        ]
      },
      technologies: ["CrewAI", "Docker", "Redis", "MongoDB", "Grafana", "Python"],
      status: "Development",
      year: "2024",
      complexity: "Very High"
    },
    {
      id: 5,
      title: "NZX Market Intelligence Agent",
      category: "Financial Intelligence",
      description: "AI agent analyzing NZX market data, news sentiment, and economic indicators to provide real-time market insights and trading recommendations.",
      purpose: "Enable investors and financial analysts to make data-driven decisions with comprehensive market analysis, sentiment tracking, and predictive insights for New Zealand financial markets.",
      capabilities: [
        "Real-time NZX data analysis",
        "News sentiment processing",
        "Market trend prediction",
        "Risk assessment scoring",
        "Portfolio optimization suggestions",
        "Automated report generation"
      ],
      technicalDetails: {
        llm: "OpenAI GPT-4",
        dataSources: "NZX API + Stats NZ",
        sentiment: "BERT-based analysis",
        prediction: "LSTM + ARIMA",
        deployment: "Cloud-based API"
      },
      metrics: {
        accuracy: 87,
        sentiment: 85,
        prediction: 78,
        insights: 95
      },
      businessImpact: {
        primary: "15% improved trading performance",
        metrics: [
          "Real-time market insights",
          "Automated sentiment analysis",
          "Risk-adjusted recommendations",
          "Comprehensive market reports"
        ]
      },
      technologies: ["OpenAI GPT-4", "BERT", "TensorFlow", "FastAPI", "PostgreSQL", "Python"],
      status: "Production",
      year: "2024",
      complexity: "High"
    },
    {
      id: 6,
      title: "Government Procurement Compliance Agent",
      category: "Regulatory Compliance",
      description: "AI agent ensuring government procurement processes comply with New Zealand regulations, policies, and transparency requirements.",
      purpose: "Automate compliance checking for government procurement processes, ensure adherence to public sector standards, and maintain transparency in government spending.",
      capabilities: [
        "Regulatory compliance validation",
        "Policy adherence checking",
        "Transparency requirement verification",
        "Automated documentation review",
        "Risk flagging and alerts",
        "Compliance report generation"
      ],
      technicalDetails: {
        llm: "Claude-3 Sonnet",
        knowledgeBase: "NZ Government APIs",
        validation: "Rule-based + AI",
        reporting: "Automated PDF generation",
        integration: "Government systems"
      },
      metrics: {
        accuracy: 96,
        compliance: 99,
        automation: 85,
        transparency: 100
      },
      businessImpact: {
        primary: "99% compliance rate",
        metrics: [
          "Automated compliance checking",
          "Reduced manual review time",
          "Improved transparency scores",
          "Consistent policy adherence"
        ]
      },
      technologies: ["Claude-3", "Python", "FastAPI", "PostgreSQL", "ReportLab", "Docker"],
      status: "Beta",
      year: "2024",
      complexity: "High"
    }
  ]

export const aiAgentStats = [
  { id: 'agents', label: 'AI Agents', value: '6' },
  { id: 'accuracy', label: 'Avg Accuracy', value: '91%' },
  { id: 'automation', label: 'Process Automation', value: '85%' },
  { id: 'availability', label: 'Availability', value: '24/7' },
]
