import { PixelSeparator } from "@/components/pixel-separator";
import { WorksCard } from "@/components/works-card";

// Sample works data
const works = [
  {
    title: "Faculty Funding Proposal Management System",
    description: "A web application designed to streamline the proposal submission and review process for faculty funding opportunities.",
    slug: "faculty-funding",
    image: "image3.jpg",
    tags: ["DBMS", "JAVA", "JavaScript"]
  },
  {
    title: "DermaVision AI",
    description: "An AI based skin disease detection platform that uses machine learning to analyze skin images and provide diagnostic insights.",
    slug: "dermavision",
    image: "image3.jpg",
    tags: ["AI/ML", "React", "Web development"]
  },
];

export default function WorksPage() {
  return (
    <div className="pixel-grid min-h-screen">
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">My Works</h1>
          <p className="text-xl max-w-2xl mx-auto">
            A collection of my projects, designs, and creative experiments.
          </p>
        </div>
        
        <PixelSeparator />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {works.map((work, index) => (
            <WorksCard
              key={work.slug}
              title={work.title}
              description={work.description}
              slug={work.slug}
              imageUrl={work.image}
              tags={work.tags}
              index={index}
            />
          ))}
        </div>
      </section>
    </div>
  );
}