// Machine Learning page datasets

export const machineLearningProjects = [
    {
      id: 1,
      title: "Equipment Failure Prediction Model",
      category: "Predictive Analytics",
      description: "Machine learning model predicting equipment failures 2 weeks in advance using sensor data and maintenance history, enabling proactive maintenance scheduling.",
      businessProblem: "Unexpected equipment failures were causing costly downtime, with average repair costs of $15K per incident and 24-48 hour service disruptions affecting operations.",
      mlApproach: "Implemented Random Forest ensemble model using 18 months of sensor data (temperature, vibration, pressure) combined with maintenance logs and failure history.",
      technicalDetails: {
        dataSize: "50,000+ sensor readings",
        features: "24 engineered features",
        algorithm: "Random Forest with hyperparameter tuning",
        validation: "Time-series cross-validation",
        deployment: "Real-time scoring pipeline"
      },
      results: {
        accuracy: 85,
        precision: 82,
        recall: 88,
        f1Score: 85
      },
      businessImpact: {
        primary: "$300K annual savings",
        metrics: [
          "85% accuracy in failure prediction",
          "2-week advance warning",
          "60% reduction in emergency repairs",
          "40% improvement in maintenance efficiency"
        ]
      },
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Azure ML"],
      status: "Production",
      year: "2023",
      complexity: "High"
    },
    {
      id: 2,
      title: "Demand Forecasting for Procurement",
      category: "Time Series Forecasting",
      description: "Advanced time series forecasting model for procurement demand planning using historical data, seasonal patterns, and external market indicators.",
      businessProblem: "Inaccurate demand forecasting led to $200K in excess inventory and frequent stockouts affecting operational efficiency and customer satisfaction.",
      mlApproach: "Developed ensemble model combining ARIMA, Prophet, and LSTM networks to capture multiple seasonal patterns and trend changes in procurement demand.",
      technicalDetails: {
        dataSize: "3 years historical data",
        features: "Seasonal, trend, and external factors",
        algorithm: "Ensemble (ARIMA + Prophet + LSTM)",
        validation: "Rolling window validation",
        deployment: "Automated monthly forecasts"
      },
      results: {
        accuracy: 78,
        mape: 15.2,
        improvement: 30,
        reliability: 92
      },
      businessImpact: {
        primary: "30% forecast improvement",
        metrics: [
          "20% reduction in inventory costs",
          "15% decrease in stockout incidents",
          "Improved supplier planning",
          "Better budget allocation"
        ]
      },
      technologies: ["Python", "Prophet", "TensorFlow", "Statsmodels", "Plotly", "Power BI"],
      status: "Production",
      year: "2023",
      complexity: "Medium"
    },
    {
      id: 3,
      title: "Expense Anomaly Detection System",
      category: "Anomaly Detection",
      description: "Intelligent system for detecting fraudulent or erroneous expense claims using unsupervised learning and statistical analysis.",
      businessProblem: "Manual expense review process was missing 15% of fraudulent claims and taking 40+ hours weekly, resulting in financial losses and compliance risks.",
      mlApproach: "Implemented Isolation Forest algorithm combined with statistical outlier detection to identify suspicious patterns in expense submissions.",
      technicalDetails: {
        dataSize: "100,000+ expense records",
        features: "Amount, category, timing, patterns",
        algorithm: "Isolation Forest + Statistical tests",
        validation: "Expert validation on flagged cases",
        deployment: "Real-time scoring API"
      },
      results: {
        accuracy: 95,
        precision: 88,
        recall: 92,
        falsePositiveRate: 5
      },
      businessImpact: {
        primary: "$50K fraud prevention",
        metrics: [
          "95% accuracy in anomaly detection",
          "80% reduction in review time",
          "Prevented fraudulent claims",
          "Improved compliance scores"
        ]
      },
      technologies: ["Python", "Scikit-learn", "Pandas", "FastAPI", "Docker", "Azure"],
      status: "Production",
      year: "2022",
      complexity: "Medium"
    },
    {
      id: 4,
      title: "Customer Churn Prediction Model",
      category: "Classification",
      description: "Predictive model identifying customers at risk of churning, enabling proactive retention strategies and targeted interventions.",
      businessProblem: "High customer acquisition costs ($500 per customer) made retention critical, but lack of early warning system resulted in 25% annual churn rate.",
      mlApproach: "Developed gradient boosting model using customer behavior data, transaction history, and engagement metrics to predict churn probability.",
      technicalDetails: {
        dataSize: "50,000 customer records",
        features: "Behavioral and transactional features",
        algorithm: "XGBoost with feature selection",
        validation: "Stratified cross-validation",
        deployment: "Monthly batch scoring"
      },
      results: {
        accuracy: 78,
        precision: 75,
        recall: 82,
        auc: 84
      },
      businessImpact: {
        primary: "15% retention improvement",
        metrics: [
          "78% accuracy in churn prediction",
          "Early identification of at-risk customers",
          "Targeted retention campaigns",
          "$150K revenue protection"
        ]
      },
      technologies: ["Python", "XGBoost", "Pandas", "Seaborn", "Jupyter", "MLflow"],
      status: "Pilot",
      year: "2024",
      complexity: "Medium"
    },
    {
      id: 5,
      title: "NZX Market Sentiment Predictor",
      category: "Time Series Forecasting",
      description: "Advanced NLP and time series model analyzing news sentiment, social media, and market data to predict NZX stock movements and market volatility.",
      businessProblem: "Investment firms needed real-time market sentiment analysis to make informed trading decisions and manage portfolio risk during market volatility periods.",
      mlApproach: "Combined BERT-based sentiment analysis with LSTM time series forecasting, incorporating real-time news feeds and social media data from New Zealand financial markets.",
      technicalDetails: {
        dataSize: "100,000+ news articles",
        features: "Sentiment scores, market indicators, social metrics",
        algorithm: "BERT + LSTM ensemble",
        validation: "Rolling window cross-validation",
        deployment: "Real-time API scoring"
      },
      results: {
        accuracy: 76,
        precision: 74,
        recall: 78,
        sentimentAccuracy: 85
      },
      businessImpact: {
        primary: "15% improved trading performance",
        metrics: [
          "Real-time sentiment analysis",
          "Market volatility prediction",
          "Automated trading signals",
          "Risk management optimization"
        ]
      },
      technologies: ["Python", "TensorFlow", "BERT", "Transformers", "FastAPI", "Docker"],
      status: "Production",
      year: "2024",
      complexity: "High"
    },
    {
      id: 6,
      title: "Procurement Price Forecasting",
      category: "Predictive Analytics",
      description: "Machine learning model predicting future procurement costs using historical pricing data, market indicators, and supplier performance metrics.",
      businessProblem: "Procurement teams faced budget overruns due to unpredictable price fluctuations in key categories, with limited visibility into future cost trends.",
      mlApproach: "Developed ensemble model combining regression algorithms with time series analysis to forecast price movements across different procurement categories.",
      technicalDetails: {
        dataSize: "50,000+ price records",
        features: "Historical prices, market indices, supplier metrics",
        algorithm: "XGBoost + ARIMA ensemble",
        validation: "Time series cross-validation",
        deployment: "Monthly forecast updates"
      },
      results: {
        accuracy: 82,
        mape: 12.5,
        improvement: 35,
        reliability: 90
      },
      businessImpact: {
        primary: "35% budget accuracy improvement",
        metrics: [
          "Reduced procurement cost variance",
          "Better supplier negotiations",
          "Improved budget planning",
          "Cost optimization insights"
        ]
      },
      technologies: ["Python", "XGBoost", "Statsmodels", "Pandas", "Streamlit", "PostgreSQL"],
      status: "Production",
      year: "2023",
      complexity: "Medium"
    }
  ]

export const machineLearningStats = [
  { id: 'avgAccuracy', label: 'Avg Model Accuracy', value: '82%' },
  { id: 'models', label: 'ML Models', value: '7' },
  { id: 'businessValue', label: 'Business Value', value: '$1M+' },
  { id: 'productionCount', label: 'In Production', value: '5' },
]
