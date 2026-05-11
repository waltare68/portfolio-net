import { Button } from "@/components/ui/button";
import { Mail, Download, Github, Linkedin } from "lucide-react";
import profilePhoto from "@/assets/test2.jpg";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-surface px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <img
            src={profilePhoto}
            alt="Professional headshot"
            className="w-32 h-32 rounded-full mx-auto mb-6 shadow-large border-4 border-primary/20"
          />
          <h1 className="text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            .NET Fullstack Developer
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Passionate software engineer specializing in modern .NET applications, 
            clean architecture, and scalable cloud solutions. Bringing ideas to life 
            through robust, efficient code.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Button variant="hero" size="lg" className="group">
            <Mail className="group-hover:scale-110 transition-transform" />
            Get In Touch
          </Button>
          <a href="https://drive.google.com/file/d/1Sx3J8J2jIUv3iYtXSbsvicQ8MQo3pwX8/view" target="_blank" rel="noopener noreferrer">
            <Button variant="professional" size="lg">
              <Download />
              Download Resume
            </Button>
          </a>
        </div>

        <div className="flex justify-center gap-6">
          <a 
            href="https://github.com/waltare68/" 
            className="text-muted-foreground hover:text-primary transition-smooth hover:scale-110 transform"
          >
            <Github className="w-6 h-6" />
          </a>
          <a 
            href="https://www.linkedin.com/in/walter-mnjala01/" 
            className="text-muted-foreground hover:text-primary transition-smooth hover:scale-110 transform"
          >
            <Linkedin className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
};