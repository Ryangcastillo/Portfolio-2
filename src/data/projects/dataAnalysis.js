// Data Analysis page content extracted for easier maintenance.

export const dataAnalysisProjects = [
  {
    id: 1,
    title: 'Supplier Performance Analytics Dashboard',
    category: 'business-intelligence',
    description: 'Comprehensive Power BI dashboard analyzing supplier performance across multiple metrics including delivery times, quality scores, and cost efficiency. Integrated data from SAP FICO and external supplier systems.',
    challenge: 'Auckland Transport needed visibility into supplier performance across 200+ vendors with inconsistent data sources and manual reporting processes taking 40+ hours monthly.',
    solution: 'Built automated Power BI dashboard with real-time data integration from SAP, SharePoint, and external APIs. Implemented KPI tracking, trend analysis, and predictive scoring.',
    impact: {
      primary: '$200K annual savings',
      metrics: [
        '15% reduction in supplier issues',
        '40 hours monthly time savings',
        '98% data accuracy improvement',
        'Real-time performance monitoring',
      ],
    },
    technologies: ['Power BI', 'SQL Server', 'SAP FICO', 'SharePoint', 'DAX'],
    duration: '3 months',
    year: '2023',
    image: '/api/placeholder/600/400',
  },
  {
    id: 2,
    title: 'Procurement Spend Analysis & Forecasting',
    category: 'predictive-analytics',
    description: 'Advanced analytics solution for procurement spend forecasting using historical data, market trends, and seasonal patterns. Enabled proactive budget planning and cost optimization.',
    challenge: 'Spark NZ required better spend forecasting accuracy and identification of cost-saving opportunities across $50M annual procurement budget.',
    solution: 'Developed predictive models using Python and integrated with Dynamics 365. Created automated reporting with scenario planning and budget variance analysis.',
    impact: {
      primary: '$150K cost savings identified',
      metrics: [
        '25% improvement in forecast accuracy',
        'Early identification of budget overruns',
        'Automated monthly reporting',
        'Strategic sourcing recommendations',
      ],
    },
    technologies: ['Python', 'Power BI', 'Dynamics 365', 'Pandas', 'Scikit-learn'],
    duration: '4 months',
    year: '2023',
    image: '/api/placeholder/600/400',
  },
  {
    id: 3,
    title: 'Vendor Master Data Optimization',
    category: 'data-modeling',
    description: 'Comprehensive data cleansing and governance project to eliminate duplicate vendors, standardize data formats, and implement automated quality checks.',
    challenge: 'Multiple systems contained 15,000+ vendor records with 30% duplicates, inconsistent naming conventions, and manual data entry errors causing process delays.',
    solution: 'Implemented automated data matching algorithms, created standardized data entry workflows using PowerApps, and established ongoing governance processes.',
    impact: {
      primary: '98% data quality achieved',
      metrics: [
        '40% reduction in vendor onboarding time',
        'Eliminated 4,500 duplicate records',
        'Automated quality monitoring',
        'Standardized data governance',
      ],
    },
    technologies: ['PowerApps', 'SharePoint', 'SQL', 'Power Automate', 'Excel'],
    duration: '6 months',
    year: '2022',
    image: '/api/placeholder/600/400',
  },
  {
    id: 4,
    title: 'Contract Performance Monitoring System',
    category: 'business-intelligence',
    description: 'Real-time contract performance monitoring system with automated alerts for renewal dates, compliance issues, and performance metrics.',
    challenge: 'Manual contract tracking across 500+ contracts led to missed renewals, compliance issues, and lack of performance visibility.',
    solution: 'Built comprehensive monitoring system using Power BI and ServiceNow integration with automated workflows and performance scorecards.',
    impact: {
      primary: 'Zero missed renewals',
      metrics: [
        '30% improvement in contract compliance',
        'Automated renewal notifications',
        'Performance trend analysis',
        'Risk mitigation protocols',
      ],
    },
    technologies: ['Power BI', 'ServiceNow', 'Azure DevOps', 'Power Automate'],
    duration: '3 months',
    year: '2022',
    image: '/api/placeholder/600/400',
  },
  {
    id: 5,
    title: 'Financial Audit Data Analysis',
    category: 'data-modeling',
    description: 'Automated audit trail generation and anomaly detection system for internal and external audit requirements, reducing manual effort and improving accuracy.',
    challenge: 'Quarterly audits required 80+ hours of manual data extraction and analysis from multiple systems with high error rates and delayed reporting.',
    solution: 'Created automated data extraction pipelines with anomaly detection algorithms and standardized audit report generation.',
    impact: {
      primary: '60% reduction in audit prep time',
      metrics: [
        'Automated anomaly detection',
        'Standardized audit trails',
        'Improved compliance scores',
        'Real-time data validation',
      ],
    },
    technologies: ['SQL', 'Advanced Excel', 'Power BI', 'VBA', 'Python'],
    duration: '2 months',
    year: '2021',
    image: '/api/placeholder/600/400',
  },
  {
    id: 6,
    title: 'NZX Trading Volume Predictor',
    category: 'predictive-analytics',
    description: 'Python-based predictive model analyzing NZX market data to forecast trading volumes and identify market trends using historical data and economic indicators.',
    challenge: 'Investment firms needed accurate predictions of NZX trading volumes to optimize trading strategies and manage market exposure during periods of high volatility.',
    solution: 'Developed time series forecasting model using Python with ARIMA and LSTM networks, incorporating Stats NZ economic indicators and market sentiment data.',
    impact: {
      primary: '78% prediction accuracy',
      metrics: [
        'Improved trading strategy performance',
        'Better risk management',
        'Reduced market exposure costs',
        'Automated market analysis',
      ],
    },
    technologies: ['Python', 'TensorFlow', 'Pandas', 'Statsmodels', 'Plotly'],
    duration: '4 months',
    year: '2024',
    image: '/api/placeholder/600/400',
  },
  {
    id: 7,
    title: 'Government Contract Spend Analysis',
    category: 'business-intelligence',
    description: 'Comprehensive analysis of New Zealand government procurement data to identify spending patterns, supplier performance, and cost optimization opportunities across agencies.',
    challenge: 'Government agencies needed visibility into $50B+ annual procurement spend to identify savings opportunities and improve supplier relationships.',
    solution: 'Built Python-based analytics platform processing government contract data with automated reporting, supplier scoring, and spend optimization recommendations.',
    impact: {
      primary: '$200M potential savings identified',
      metrics: [
        'Comprehensive spend visibility',
        'Supplier performance scoring',
        'Automated contract analysis',
        'Strategic sourcing insights',
      ],
    },
    technologies: ['Python', 'PostgreSQL', 'Streamlit', 'Pandas', 'Scikit-learn'],
    duration: '6 months',
    year: '2023',
    image: '/api/placeholder/600/400',
  },
]

const baseCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'business-intelligence', label: 'Business Intelligence' },
  { id: 'predictive-analytics', label: 'Predictive Analytics' },
  { id: 'data-modeling', label: 'Data Modeling' },
  { id: 'process-optimization', label: 'Process Optimization' },
]

export const dataAnalysisCategories = baseCategories.map((category) => {
  if (category.id === 'all') {
    return { ...category, count: dataAnalysisProjects.length }
  }

  const count = dataAnalysisProjects.filter((project) => project.category === category.id).length
  return { ...category, count }
})
