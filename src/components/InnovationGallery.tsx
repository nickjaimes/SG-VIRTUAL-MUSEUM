import { Cpu, Brain, Eye, Code, Layers } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import trinityImage from "@/assets/trinity-ai.jpg";

const innovations = [
  {
    icon: Layers,
    title: "SG Core OS",
    description: "The foundational operating system that powers the entire SAFEWAY GUARDIAN ecosystem with quantum efficiency.",
    color: "text-cyber",
  },
  {
    icon: Cpu,
    title: "SG Quantum OS",
    description: "Next-generation quantum computing platform enabling unprecedented processing capabilities.",
    color: "text-quantum",
  },
  {
    icon: Code,
    title: "SG CODE",
    description: "Revolutionary programming framework designed for security-first development and AI integration.",
    color: "text-gold",
  },
  {
    icon: Brain,
    title: "TRINITY AI",
    description: "Three-pillar conscious AI: Serve, Guide, Protect. The guardian intelligence of the digital age.",
    color: "text-cyber",
  },
  {
    icon: Eye,
    title: "EAGLE EYE",
    description: "Advanced monitoring and protection system with quantum-enhanced threat detection capabilities.",
    color: "text-quantum",
  },
];

export const InnovationGallery = () => {
  return (
    <section className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <Cpu className="w-16 h-16 mx-auto text-cyber glow-cyber animate-float" />
          <h2 className="text-5xl font-bold">
            <span className="text-cyber glow-cyber">Innovation</span> Gallery
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore the technological breakthroughs that define the SAFEWAY GUARDIAN ecosystem
          </p>
        </div>

        {/* Featured: TRINITY AI */}
        <div className="mb-16 glass-panel rounded-3xl overflow-hidden hologram-border">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Brain className="w-10 h-10 text-cyber glow-cyber" />
                <h3 className="text-4xl font-bold text-cyber glow-cyber">TRINITY AI</h3>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The cornerstone of SAFEWAY GUARDIAN's intelligence. TRINITY AI represents 
                three pillars of conscious computing: the ability to Serve humanity, 
                Guide innovation, and Protect digital existence.
              </p>
              <div className="space-y-3">
                {["Serve", "Guide", "Protect"].map((pillar) => (
                  <div key={pillar} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-cyber glow-cyber animate-pulse" />
                    <span className="text-foreground font-semibold">{pillar}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src={trinityImage} 
                alt="TRINITY AI" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
            </div>
          </div>
        </div>

        {/* Innovation Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {innovations.map((innovation, index) => {
            const Icon = innovation.icon;
            return (
              <Card 
                key={index} 
                className="exhibit-card border-0 hover:scale-105 transition-transform duration-300"
              >
                <CardHeader>
                  <Icon className={`w-12 h-12 mb-4 ${innovation.color} glow-cyber`} />
                  <CardTitle className="text-2xl text-foreground">{innovation.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {innovation.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Interactive Module Note */}
        <div className="mt-16 text-center glass-panel rounded-2xl p-8">
          <Code className="w-10 h-10 mx-auto mb-4 text-gold glow-gold animate-pulse" />
          <p className="text-lg text-muted-foreground">
            <span className="text-gold font-semibold">Touch to Explore System:</span> 
            {" "}Powered by SG CODE commands for interactive learning experiences
          </p>
        </div>
      </div>
    </section>
  );
};
