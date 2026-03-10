import type { Metadata } from "next";
import About from "@/src/components/sections/About";
import Skills from "@/src/components/sections/Skills";

export const metadata: Metadata = {
  title: "About | Kalsoom Saeed",
  description: "Learn more about Kalsoom Saeed - Web Developer, AI Enthusiast, and Digital Creator.",
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <h1 className="text-4xl font-bold text-center">
          About <span className="gradient-text">Me</span>
        </h1>
      </div>
      <About />
      <Skills />
    </div>
  );
}
