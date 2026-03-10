import type { Metadata } from "next";
import Contact from "@/src/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact | Kalsoom Saeed",
  description: "Get in touch with Kalsoom Saeed for web development projects, collaborations, or just to say hello.",
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      <Contact />
    </div>
  );
}
