'use client';

import Link from "next/link";
import { ArrowRight, Code2, Brain, Rocket } from "lucide-react";
import { Button } from "../ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-neon/5" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/10 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 animate-fadeIn">
            <Rocket className="h-4 w-4" />
            <span>Available for freelance projects</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            Building the Future with{" "}
            <span className="gradient-text">Code & AI</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-muted-foreground mb-4 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            Web Developer | AI Enthusiast | Digital Creator
          </p>

          <p className="text-lg text-muted-foreground max-w-2xl mb-10 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
            I create modern web applications, explore the possibilities of AI, 
            and build digital products that make a difference.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
            <Link href="/projects">
              <Button size="lg" className="gap-2">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/blog">
              <Button size="lg" variant="outline" className="gap-2">
                Read Blog
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t w-full max-w-2xl animate-fadeIn" style={{ animationDelay: '0.5s' }}>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Code2 className="h-6 w-6 text-primary" />
              </div>
              <div className="text-3xl font-bold">50+</div>
              <div className="text-sm text-muted-foreground">Projects Built</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Brain className="h-6 w-6 text-neon" />
              </div>
              <div className="text-3xl font-bold">5+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Rocket className="h-6 w-6 text-primary" />
              </div>
              <div className="text-3xl font-bold">100%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
