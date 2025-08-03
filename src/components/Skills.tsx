import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "Backend Technologies",
    icon: "🔧",
    skills: [".NET Core", "C#", "ASP.NET", "Entity Framework", "SQL Server", "Azure", "Docker", "Microservices"]
  },
  {
    title: "Frontend Development", 
    icon: "🎨",
    skills: ["React", "TypeScript", "Angular", "Blazor", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"]
  },
  {
    title: "Cloud & DevOps",
    icon: "☁️", 
    skills: ["Azure", "AWS", "CI/CD", "Git", "Azure DevOps", "Kubernetes", "Redis", "Application Insights"]
  },
  {
    title: "Database & APIs",
    icon: "🗄️",
    skills: ["SQL Server", "PostgreSQL", "REST APIs", "GraphQL", "SignalR", "LINQ", "Dapper"]
  }
];

export const Skills = () => {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Technical Expertise</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive skillset spanning the entire development lifecycle
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <Card 
              key={category.title} 
              className="shadow-soft hover:shadow-medium transition-smooth hover:-translate-y-1 transform"
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <span className="text-2xl">{category.icon}</span>
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary"
                      className="hover:bg-primary hover:text-primary-foreground transition-smooth cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};