import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  Target,
  Code,
  BarChart3,
  CheckCircle,
  Cpu,
  Database
} from 'lucide-react'
import { machineLearningProjects, machineLearningStats } from '@/data/projects/machineLearning'

const MachineLearning = () => {
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = machineLearningProjects


  const getStatusColor = (status) => {
    switch (status) {
      case 'Production': return 'bg-green-500'
      case 'Pilot': return 'bg-yellow-500'
      case 'Development': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'High': return 'text-red-500'
      case 'Medium': return 'text-yellow-500'
      case 'Low': return 'text-green-500'
      default: return 'text-gray-500'
    }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Predictive Analytics': return TrendingUp
      case 'Time Series Forecasting': return BarChart3
      case 'Anomaly Detection': return AlertTriangle
      case 'Classification': return Target
      case 'Risk Modeling': return Cpu
      default: return Brain
    }
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Machine Learning & Predictive Analytics
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
            Applying advanced machine learning techniques to solve procurement and financial challenges,
            from price forecasting and market prediction to risk assessment and sentiment analysis.
            Each model delivers measurable business value through data-driven insights and cost optimization.
          </p>
          
          {/* ML Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {machineLearningStats.map((stat) => (
              <div key={stat.id} className="text-center">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {projects.map((project) => {
            const IconComponent = getCategoryIcon(project.category)
            const isExpanded = selectedProject === project.id
            
            return (
              <Card key={project.id} className="overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge variant="secondary">{project.category}</Badge>
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(project.status)}`} />
                          <span className="text-xs text-muted-foreground">{project.status}</span>
                        </div>
                        <CardTitle className="text-xl">{project.title}</CardTitle>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground mb-1">{project.year}</div>
                      <div className={`text-xs font-medium ${getComplexityColor(project.complexity)}`}>
                        {project.complexity} Complexity
                      </div>
                    </div>
                  </div>
                  
                  <CardDescription className="text-sm leading-relaxed mt-3">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg">
                    {project.results.accuracy && (
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{project.results.accuracy}%</div>
                        <div className="text-xs text-muted-foreground">Accuracy</div>
                      </div>
                    )}
                    {project.results.precision && (
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{project.results.precision}%</div>
                        <div className="text-xs text-muted-foreground">Precision</div>
                      </div>
                    )}
                    {project.results.recall && (
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">{project.results.recall}%</div>
                        <div className="text-xs text-muted-foreground">Recall</div>
                      </div>
                    )}
                    {project.results.improvement && (
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">+{project.results.improvement}%</div>
                        <div className="text-xs text-muted-foreground">Improvement</div>
                      </div>
                    )}
                  </div>

                  {/* Business Impact */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Target className="w-4 h-4 text-green-500" />
                      <span className="font-medium text-green-600 dark:text-green-400">
                        {project.businessImpact.primary}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {project.businessImpact.metrics.map((metric, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          <span className="text-muted-foreground">{metric}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="font-medium text-sm mb-3">Technologies & Tools</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Expand/Collapse Button */}
                  <Button
                    variant="ghost"
                    className="w-full"
                    onClick={() => setSelectedProject(isExpanded ? null : project.id)}
                  >
                    {isExpanded ? 'Show Less' : 'View Technical Details'}
                    <Code className="w-4 h-4 ml-2" />
                  </Button>

                  {/* Expanded Technical Details */}
                  {isExpanded && (
                    <div className="space-y-6 pt-6 border-t border-border">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Business Problem */}
                        <div>
                          <h4 className="font-medium mb-3 flex items-center">
                            <AlertTriangle className="w-4 h-4 mr-2 text-orange-500" />
                            Business Challenge
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {project.businessProblem}
                          </p>
                        </div>

                        {/* ML Approach */}
                        <div>
                          <h4 className="font-medium mb-3 flex items-center">
                            <Brain className="w-4 h-4 mr-2 text-blue-500" />
                            ML Approach
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {project.mlApproach}
                          </p>
                        </div>
                      </div>

                      {/* Technical Specifications */}
                      <div>
                        <h4 className="font-medium mb-3 flex items-center">
                          <Cpu className="w-4 h-4 mr-2 text-purple-500" />
                          Technical Specifications
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {Object.entries(project.technicalDetails).map(([key, value]) => (
                            <div key={key} className="p-3 bg-muted/30 rounded-lg">
                              <div className="text-xs text-muted-foreground mb-1">
                                {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                              </div>
                              <div className="text-sm font-medium">{value}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* ML Methodology Section */}
        <section className="mt-20 py-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-2xl">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">ML Development Methodology</h2>
              <p className="text-muted-foreground">
                Rigorous approach ensuring reliable, production-ready machine learning solutions
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="font-semibold mb-3">Data Engineering</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>Financial data integration</div>
                  <div>Feature engineering</div>
                  <div>Real-time data pipelines</div>
                </div>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-purple-500" />
                </div>
                <h3 className="font-semibold mb-3">Model Development</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>Algorithm selection & tuning</div>
                  <div>Time series modeling</div>
                  <div>NLP for market sentiment</div>
                </div>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-semibold mb-3">Production & Value</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>Model deployment & API</div>
                  <div>Performance monitoring</div>
                  <div>Business impact tracking</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default MachineLearning

