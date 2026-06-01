
import Link from "next/link";
import { PixelSeparator } from "@/components/pixel-separator";
import { ArrowLeftIcon, ExternalLinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

// Sample works data (in a real app, this would come from a database)
const works = {
  "faculty-funding": {
    title: "Faculty Funding Proposal Management System",
    description: "A web application designed to streamline the proposal submission and review process for faculty funding opportunities.",
    content: `
      A system designed to streamline the proposal submission and review process for faculty funding opportunities.

      The project combines admin functionalities with a user-friendly interface to facilitate seamless proposal management.

      Key Features:

      1. Comprehensive Proposal Management
      2. Role-based Access Control
      3. Real-time Notifications
      4. Document Management
      5. Analytics Dashboard

      Technical Stack:

      - React for UI components
      - MysQL for database management
      - Java servlets for backend logic
      - Html/CSS for frontend design
      - javascript for interactivity
    `,
    tags: ["DBMS", "JAVA", "JavaScript"],
    link: "https://github.com/tanishka-28/Faculty-Funding-Proposal-Management-System"
  },
  "dermavision": {
    title: "DermaVision AI",
    description: "An AI based skin disease detection platform that uses machine learning to analyze skin images and provide diagnostic insights.",
    content: `
      An AI-based skin disease detection platform that uses machine learning to analyze skin images and provide diagnostic insights.
    `,
    tags: ["AI/ML", "React", "Web development"],
    link: "https://github.com/tanishka-28/DermaVision-AI"
  }
};

export function generateStaticParams() {
  return Object.keys(works).map((slug) => ({
    slug,
  }));
}

export default function WorksPost({ params }: { params: { slug: string } }) {
  const work = works[params.slug as keyof typeof works];

  if (!work) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Button asChild variant="outline" className="pixel-button">
            <Link href="/works">
              <ArrowLeftIcon className="mr-2 h-5 w-5" />
              Back to Works
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pixel-grid min-h-screen">
      <article className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <Button asChild variant="outline" className="pixel-button mb-8">
            <Link href="/works" className="flex items-center">
              <ArrowLeftIcon className="mr-2 h-5 w-5" />
              Back to Works
            </Link>
          </Button>

          <div>
            <h1 className="text-4xl font-bold mb-6">{work.title}</h1>
            
            <div className="flex flex-wrap gap-2 mb-8">
              {work.tags.map((tag) => (
                <span 
                  key={tag}
                  className="bg-primary text-foreground px-3 py-1 text-sm font-medium border-2 border-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <PixelSeparator />

            <div className="prose prose-lg dark:prose-invert mt-8 space-y-6">
              {work.content.split("\n\n").map((paragraph, index) => (
                <p key={index} className="text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <PixelSeparator />

            <div className="mt-8 text-center">
              <Button asChild className="pixel-button text-lg py-6">
                <a href={work.link} target="_blank" rel="noopener noreferrer" className="flex items-center">
                  Visit Project
                  <ExternalLinkIcon className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}