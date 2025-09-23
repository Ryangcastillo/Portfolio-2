import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Bot, 
  MessageSquare, 
  FileText, 
  Workflow, 
  Network,
  Zap,
  CheckCircle,
  Users,
  TrendingUp,
  Cpu,
  Brain,
  Settings
} from 'lucide-react'
import { aiAgentProjects, aiAgentStats } from '@/data/projects/aiAgents'

const AIAgents = () => {
  const [selectedAgent, setSelectedAgent] = useState(null)

  const aiProjects = aiAgentProjects



  const getStatusColor = (status) => {
    switch (status) {
      case 'Production': return 'bg-green-500'
      case 'Pilot': return 'bg-yellow-500'
      case 'Beta': return 'bg-blue-500'
      case 'Development': return 'bg-purple-500'
      default: return 'bg-gray-500'
    }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Conversational AI': return MessageSquare
      case 'Document Automation': return FileText
      case 'Process Automation': return Workflow
      case 'Agent Orchestration': return Network
      case 'Document Intelligence': return Brain
      default: return Bot
    }
  }

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'Very High': return 'text-red-600'
      case 'High': return 'text-red-500'
      case 'Medium': return 'text-yellow-500'
      case 'Low': return 'text-green-500'
      default: return 'text-gray-500'
    }
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            AI Agent Development & Orchestration
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
            Cutting-edge AI agent systems that automate complex business processes, 
            from conversational interfaces to multi-agent orchestration workflows. 
            Each solution demonstrates advanced AI implementation and measurable business impact.
          </p>
          
          {/* AI Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {aiAgentStats.map((stat) => (
              <div key={stat.id} className="text-center">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Projects */}
        <div className="space-y-8 mb-16">
          {aiProjects.map((project) => {
            const IconComponent = getCategoryIcon(project.category)
            const isExpanded = selectedAgent === project.id
            
            return (
              <Card key={project.id} className="overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-white" />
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
                  {/* Performance Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-2xl font-bold text-primary">
                          {typeof value === 'number' ? `${value}%` : value}
                        </div>
                        <div className="text-xs text-muted-foreground capitalize">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Business Impact */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-green-500" />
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

                  {/* Key Capabilities */}
                  <div>
                    <h4 className="font-medium text-sm mb-3">AI Capabilities</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {project.capabilities.slice(0, 4).map((capability, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          <Bot className="w-3 h-3 text-blue-500 flex-shrink-0" />
                          <span className="text-muted-foreground">{capability}</span>
                        </div>
                      ))}
                    </div>
                    {project.capabilities.length > 4 && (
                      <div className="text-xs text-muted-foreground mt-2">
                        +{project.capabilities.length - 4} more capabilities
                      </div>
                    )}
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="font-medium text-sm mb-3">Technology Stack</h4>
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
                    onClick={() => setSelectedAgent(isExpanded ? null : project.id)}
                  >
                    {isExpanded ? 'Hide Technical Details' : 'View Technical Architecture'}
                    <Settings className="w-4 h-4 ml-2" />
                  </Button>

                  {/* Expanded Technical Details */}
                  {isExpanded && (
                    <div className="space-y-6 pt-6 border-t border-border">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Purpose & Approach */}
                        <div>
                          <h4 className="font-medium mb-3 flex items-center">
                            <Brain className="w-4 h-4 mr-2 text-blue-500" />
                            Purpose & Approach
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {project.purpose}
                          </p>
                        </div>

                        {/* Technical Architecture */}
                        <div>
                          <h4 className="font-medium mb-3 flex items-center">
                            <Cpu className="w-4 h-4 mr-2 text-purple-500" />
                            Technical Architecture
                          </h4>
                          <div className="space-y-2">
                            {Object.entries(project.technicalDetails).map(([key, value]) => (
                              <div key={key} className="flex justify-between text-sm">
                                <span className="text-muted-foreground capitalize">
                                  {key.replace(/([A-Z])/g, ' $1')}:
                                </span>
                                <span className="font-medium">{value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* All Capabilities */}
                      <div>
                        <h4 className="font-medium mb-3 flex items-center">
                          <Zap className="w-4 h-4 mr-2 text-yellow-500" />
                          Complete Capability Set
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {project.capabilities.map((capability, index) => (
                            <div key={index} className="flex items-center space-x-2 text-sm">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                              <span className="text-muted-foreground">{capability}</span>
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

        {/* AI Development Methodology */}
        <section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 rounded-2xl mb-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">AI Agent Development Process</h2>
              <p className="text-muted-foreground">
                Systematic approach to building reliable, scalable AI agent systems
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="font-semibold mb-3">Design & Planning</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>Requirements analysis</div>
                  <div>Architecture design</div>
                  <div>Technology selection</div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="w-8 h-8 text-purple-500" />
                </div>
                <h3 className="font-semibold mb-3">Development</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>Agent implementation</div>
                  <div>Integration testing</div>
                  <div>Performance optimization</div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-semibold mb-3">Testing & Validation</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>Accuracy validation</div>
                  <div>Edge case testing</div>
                  <div>User acceptance</div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-orange-500" />
                </div>
                <h3 className="font-semibold mb-3">Deploy & Monitor</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>Production deployment</div>
                  <div>Performance monitoring</div>
                  <div>Continuous improvement</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Future AI Initiatives */}
        <section className="text-center">
          <h2 className="text-3xl font-bold mb-6">Future AI Initiatives</h2>
          <p className="text-muted-foreground mb-8 max-w-3xl mx-auto">
            Exploring advanced AI capabilities and emerging technologies to solve 
            increasingly complex business challenges
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <Network className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Multi-Modal AI</h3>
              <p className="text-sm text-muted-foreground">
                Integrating text, image, and audio processing for comprehensive document analysis
              </p>
            </Card>
            
            <Card className="p-6 text-center">
              <Workflow className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Autonomous Workflows</h3>
              <p className="text-sm text-muted-foreground">
                Self-optimizing business processes that adapt and improve over time
              </p>
            </Card>
            
            <Card className="p-6 text-center">
              <Users className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Human-AI Collaboration</h3>
              <p className="text-sm text-muted-foreground">
                Seamless integration of AI capabilities with human expertise and decision-making
              </p>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AIAgents

