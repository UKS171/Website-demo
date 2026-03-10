'use client';

import { 
  Code2, 
  Database, 
  Palette, 
  Server, 
  Smartphone, 
  Cloud,
  GitBranch,
  Terminal
} from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      icon: Code2,
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
    },
    {
      title: "Backend",
      icon: Server,
      skills: ["Node.js", "Express", "PostgreSQL", "REST APIs", "GraphQL"],
    },
    {
      title: "Database",
      icon: Database,
      skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "SQL"],
    },
    {
      title: "Design",
      icon: Palette,
      skills: ["Figma", "UI/UX", "Responsive Design", "Animation", "Prototyping"],
    },
    {
      title: "Mobile",
      icon: Smartphone,
      skills: ["React Native", "Responsive Web", "PWA", "Mobile-First"],
    },
    {
      title: "Cloud & DevOps",
      icon: Cloud,
      skills: ["Vercel", "AWS", "Docker", "CI/CD", "Linux"],
    },
    {
      title: "Version Control",
      icon: GitBranch,
      skills: ["Git", "GitHub", "GitLab", "Branching", "Code Review"],
    },
    {
      title: "Tools",
      icon: Terminal,
      skills: ["VS Code", "Postman", "Jest", "Webpack", "Vite"],
    },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground">
            A comprehensive toolkit built over years of hands-on experience 
            in web development and software engineering.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="group p-6 rounded-xl bg-card border hover:border-primary/50 transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <category.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-3">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
