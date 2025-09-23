// Centralized data for the Home page. Keep presentation logic in the page component.
export const homeSkills = [
  {
    id: 1,
    title: 'Python Development & Analytics',
    description: 'Pandas, NumPy, Scikit-learn, Data visualization, Statistical modeling',
    icon: 'Code',
    color: 'from-blue-500 to-blue-600',
    projects: '25+ Python projects',
    impact: '$800K+ cost optimization',
  },
  {
    id: 2,
    title: 'Procurement Spend Analytics',
    description: 'Supplier analysis, Contract optimization, Spend forecasting, Vendor performance',
    icon: 'DollarSign',
    color: 'from-green-500 to-green-600',
    projects: '15+ procurement projects',
    impact: '30% cost reduction',
  },
  {
    id: 3,
    title: 'Predictive Analytics & ML',
    description: 'Time series forecasting, Regression models, Classification, Risk assessment',
    icon: 'TrendingUp',
    color: 'from-purple-500 to-purple-600',
    projects: '12+ ML models',
    impact: '85% prediction accuracy',
  },
  {
    id: 4,
    title: 'Data Engineering & Automation',
    description: 'ETL pipelines, API integration, Automated reporting, Database optimization',
    icon: 'Zap',
    color: 'from-orange-500 to-orange-600',
    projects: '20+ automated solutions',
    impact: '60% time savings',
  },
]

export const homeFeaturedProjects = [
  {
    id: 1,
    title: 'NZX Market Trend Predictor',
    description: 'Python-based predictive analytics system analyzing NZX market data to forecast stock price movements and identify trading opportunities using historical data and market indicators.',
    impact: '78% prediction accuracy',
    tech: ['Python', 'TensorFlow', 'Pandas', 'Plotly'],
    category: 'Predictive Analytics',
    link: '/machine-learning',
  },
  {
    id: 2,
    title: 'Government Procurement Spend Analyzer',
    description: 'Advanced analytics platform processing New Zealand government procurement data to identify spending patterns, supplier performance, and cost optimization opportunities across agencies.',
    impact: '$500K+ annual savings',
    tech: ['Python', 'Scikit-learn', 'PostgreSQL', 'Streamlit'],
    category: 'Data Analysis',
    link: '/data-analysis',
  },
  {
    id: 3,
    title: 'Supply Chain Risk Assessment Model',
    description: 'Machine learning model evaluating supplier reliability using Stats NZ economic indicators, company financial data, and market conditions to predict supply chain disruptions.',
    impact: '25% risk reduction',
    tech: ['Python', 'XGBoost', 'FastAPI', 'Docker'],
    category: 'Machine Learning',
    link: '/machine-learning',
  },
]

export const homeHeroStats = [
  { id: 'experience', label: 'Years Python Experience', value: '8+' },
  { id: 'savings', label: 'Procurement Savings', value: '$800K+' },
  { id: 'projects', label: 'Python Projects', value: '25+' },
]
