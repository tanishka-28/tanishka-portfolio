import Image from "next/image";
import { PixelSeparator } from "@/components/pixel-separator";
import { AboutSection } from "@/components/about-section";

export default function AboutPage() {
  return (
    <div className="pixel-grid min-h-screen">
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Me</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Get to know the person behind the pixels.
          </p>
        </div>
        
        <PixelSeparator />
        
        <AboutSection />
        
        <PixelSeparator />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">My Journey</h2>
            
            <p className="text-lg">
            My journey into technology began with a curiosity about how websites, applications, and digital systems work behind the scenes. What started as exploring programming concepts soon grew into a passion for building projects that combine creativity with problem-solving.
            </p>
            
            <p className="text-lg">
            As a Computer Science student, I've worked on projects ranging from full-stack web applications to AI-powered solutions. Each project has taught me something new—whether it's designing intuitive user experiences, working with databases, or applying machine learning to solve real-world challenges.
            </p>
            
            <p className="text-lg">
            I believe the best way to learn is by building. Every project, challenge, and line of code has helped me grow as a developer, and I'm excited to continue exploring new technologies while creating meaningful and impactful solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="relative h-48 pixel-card overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/1762851/pexels-photo-1762851.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="Working on designs"
                fill
                className="object-cover"
                style={{ imageRendering: "pixelated" }}
              />
            </div>
            
            <div className="relative h-48 pixel-card overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="Coding session"
                fill
                className="object-cover"
                style={{ imageRendering: "pixelated" }}
              />
            </div>
            
            <div className="relative h-48 pixel-card overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/5935794/pexels-photo-5935794.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="Design workshop"
                fill
                className="object-cover"
                style={{ imageRendering: "pixelated" }}
              />
            </div>
            
            <div className="relative h-48 pixel-card overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/7014337/pexels-photo-7014337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="Speaking at conference"
                fill
                className="object-cover"
                style={{ imageRendering: "pixelated" }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}