'use client';

import Image from "next/image";
import { Code2, Palette, Lightbulb, Zap } from "lucide-react";

export default function About() {
  const skills = [
    {
      icon: Code2,
      title: "Web Development",
      description: "Building responsive and performant web applications with modern technologies.",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Creating intuitive and beautiful user interfaces that delight users.",
    },
    {
      icon: Lightbulb,
      title: "AI Integration",
      description: "Leveraging artificial intelligence to create smarter applications.",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Optimizing applications for speed, scalability, and best practices.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-neon/20 p-1">
              <div className="w-full h-full rounded-xl bg-muted flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Code2 className="h-16 w-16 text-primary" />
                  </div>
                  <p className="text-muted-foreground">Kalsoom Saeed</p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-neon/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              I&apos;m a passionate web developer and AI enthusiast dedicated to creating 
              innovative digital solutions. With expertise in modern web technologies 
              and a keen interest in artificial intelligence, I bridge the gap between 
              cutting-edge technology and practical applications.
            </p>
            <p className="text-muted-foreground mb-8">
              My journey in tech has been driven by curiosity and a desire to build 
              products that make a real impact. Whether it&apos;s crafting seamless user 
              experiences or integrating AI capabilities, I approach every project 
              with creativity and technical excellence.
            </p>

            {/* Skills Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill.title}
                  className="p-4 rounded-lg bg-background border hover:border-primary/50 transition-colors"
                >
                  <skill.icon className="h-6 w-6 text-primary mb-2" />
                  <h3 className="font-semibold mb-1">{skill.title}</h3>
                  <p className="text-sm text-muted-foreground">{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
