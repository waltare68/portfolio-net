import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Route Assistant Generation System - (RAG)",
    description: "This is an MVC .Net project that utilizes Google maps Api to help find the shortest routes for logistics companies.",
    technologies: [".NET Core", "HTML", "SQL Server", "EF Core", "Azure"],
    github: "#",
    demo: "#",
    featured: true
  },
  {
    title: "Simple Tasker Management System", 
    description: "This is a simple .net Project that aims or helps users manage their backlog or tasks effeciently.",
    technologies: ["Microservices", "Docker", "Azure", "Redis", "RabbitMQ"],
    github: "#",
    demo: "#",
    featured: true
  },
  {
    title: "Real-Time Analytics Dashboard",
    description: "Interactive dashboard with live data visualization using Blazor Server and Chart.js for business intelligence.",
    technologies: ["Blazor", "Chart.js", "Entity Framework", "PostgreSQL"],
    github: "#",
    demo: "#",
    featured: false
  },
  {
    title: "API Gateway & Authentication Service",
    description: "Centralized authentication and authorization system with JWT tokens and OAuth2 integration.",
    technologies: ["ASP.NET Core", "JWT", "OAuth2", "Identity Server"],
    github: "#", 
    demo: "#",
    featured: false
  }
];

export const Projects = () => {
  return (
    <section className="py-20 px-6 bg-gradient-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Projects that I am able to publicly  showcase and demonstrate my skills in Software Enterprise development, cloud solutions, and web technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.title}
              className={`shadow-soft hover:shadow-large transition-smooth hover:-translate-y-2 transform ${
                project.featured ? 'border-primary/30 bg-gradient-to-br from-card to-primary/5' : ''
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl mb-2 flex items-center gap-2">
                      {project.title}
                      {project.featured && (
                        <Badge variant="default" className="text-xs">Featured</Badge>
                      )}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <Badge 
                      key={tech}
                      variant="secondary"
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-3">
                  {(project.github !== "#" && project.demo !== "#") ? (
                    <>
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.github} className="flex items-center gap-2" target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4" />
                          Code
                        </a>
                      </Button>
                      <Button variant="default" size="sm" asChild>
                        <a href={project.demo} className="flex items-center gap-2" target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      </Button>
                    </>
                  ) : (
                    <Button variant="secondary" size="sm" disabled>
                      Not Available
                    </Button>
                  )}
                </div>

              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};