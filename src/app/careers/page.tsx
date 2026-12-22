import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import CareersPageContent from "@/components/sections/CareersPageContent";
import TechStackExplorer from "@/components/sections/TechStackExplorer";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Careers | Join Aayup Technologies",
  description:
    "Explore open software engineering, UI/UX design, and AI roles at Aayup Technologies. Join our team for high-impact projects and growth.",
});

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary/20 selection:text-primary">
      <Navigation />
      <CareersPageContent />
      <div className="py-6 bg-slate-50 border-t border-slate-200">
        <TechStackExplorer />
      </div>
      <Footer />
      <Chatbot />
    </main>
  );
}
