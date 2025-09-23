import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  BarChart3,
  Database,
  TrendingUp,
  Target,
  ExternalLink,
  Filter,
  Clock,
  Users,
  Zap,
} from 'lucide-react'
import { dataAnalysisCategories, dataAnalysisProjects } from '@/data/projects/dataAnalysis'

const categoryIcons = {
  'business-intelligence': BarChart3,
  'predictive-analytics': TrendingUp,
  'data-modeling': Database,
  'process-optimization': Zap,
}

const DataAnalysis = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const projects = dataAnalysisProjects
  const categories = dataAnalysisCategories

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  const getCategoryIcon = (categoryId) => categoryIcons[categoryId] ?? BarChart3

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Data Analysis & Business Intelligence
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Driving strategic procurement and operational decisions through advanced analytics,
            interactive reporting, and automated insights tailored to New Zealand enterprises.
          </p>
        </div>

        {/* Results Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-3">
                <BarChart3 className="w-5 h-5 text-primary" />
                <CardTitle className="text-sm font-semibold text-muted-foreground">
                  Annual Savings Identified
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">$350K+</p>
              <p className="text-sm text-muted-foreground">
                Combined savings from procurement analytics implementations.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-primary" />
                <CardTitle className="text-sm font-semibold text-muted-foreground">
                  Forecast Accuracy
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">+25%</p>
              <p className="text-sm text-muted-foreground">
                Improvement in predictive models for procurement spend and risk.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <CardTitle className="text-sm font-semibold text-muted-foreground">
                  Time Saved Monthly
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">40+ hrs</p>
              <p className="text-sm text-muted-foreground">
                Manual reporting replaced by automated dashboards and alerts.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-primary" />
                <CardTitle className="text-sm font-semibold text-muted-foreground">
                  Stakeholder Adoption
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">98%</p>
              <p className="text-sm text-muted-foreground">
                Engagement with analytics tools across procurement teams.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Filter className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Project Categories</h2>
                <p className="text-sm text-muted-foreground">
                  Filter projects by their primary analytics focus area.
                </p>
              </div>
            </div>

            <Tabs defaultValue="all" className="w-full lg:w-auto" value={selectedCategory} onValueChange={setSelectedCategory}>
              <TabsList className="flex flex-wrap lg:flex-nowrap gap-2 lg:gap-0">
                {categories.map((category) => {
                  const Icon = getCategoryIcon(category.id)

                  return (
                    <TabsTrigger key={category.id} value={category.id} className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <Icon className="w-4 h-4 mr-2" />
                      {category.label}
                      <span className="ml-2 text-xs bg-muted px-2 py-0.5 rounded-full">
                        {category.count}
                      </span>
                    </TabsTrigger>
                  )
                })}
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const CategoryIcon = getCategoryIcon(project.category)

            return (
              <Card key={project.id} className="flex flex-col h-full">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="capitalize">
                          {project.category.replace('-', ' ')}
                        </Badge>
                        <CategoryIcon className="w-4 h-4 text-primary" />
                      </div>
                      <CardTitle className="text-2xl mb-2">{project.title}</CardTitle>
                      <CardDescription className="leading-relaxed">
                        {project.description}
                      </CardDescription>
                    </div>
                    <Button variant="outline" size="icon" className="shrink-0">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Challenge
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Solution
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.solution}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Impact
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium text-green-600 dark:text-green-400">
                        <Target className="w-4 h-4" />
                        {project.impact.primary}
                      </div>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {project.impact.metrics.map((metric) => (
                          <li key={metric} className="flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-primary mt-2" />
                            <span>{metric}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                        Duration
                      </p>
                      <p className="text-sm font-medium">{project.duration}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                        Year
                      </p>
                      <p className="text-sm font-medium">{project.year}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default DataAnalysis
