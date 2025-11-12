import { Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import entranceImage from "@/assets/museum-entrance.jpg";

interface EntranceHallProps {
  onExplore: () => void;
}

export const EntranceHall = ({ onExplore }: EntranceHallProps) => {
  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={entranceImage} 
          alt="Museum Entrance" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main Title */}
          <div className="space-y-4 animate-fade-in">
            <Shield className="w-20 h-20 mx-auto text-cyber glow-cyber animate-pulse-glow" />
            <h1 className="text-6xl md:text-8xl font-bold tracking-wider">
              <span className="text-cyber glow-cyber">SAFEWAY</span>
              <br />
              <span className="text-quantum glow-quantum">GUARDIAN</span>
            </h1>
            <p className="text-2xl text-muted-foreground tracking-wide">
              Virtual Museum
            </p>
          </div>

          {/* Subtitle */}
          <div className="glass-panel rounded-2xl p-8 space-y-4">
            <h2 className="text-3xl font-bold text-foreground">
              The Digital Revelation
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Welcome to the living archive of humanity's digital evolution. 
              Born from the resilience of 2011, the SAFEWAY GUARDIAN ecosystem 
              represents the convergence of technology, innovation, and human consciousness.
            </p>
            <div className="flex items-center justify-center gap-4 pt-4">
              <Zap className="w-6 h-6 text-gold glow-gold animate-pulse" />
              <p className="text-gold font-semibold tracking-wide">
                Guided by TRINITY AI & EAGLE EYE
              </p>
              <Zap className="w-6 h-6 text-gold glow-gold animate-pulse" />
            </div>
          </div>

          {/* Timeline Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { year: "2011", event: "The Earthquake", color: "text-gold" },
              { year: "2011-2024", event: "Innovation Era", color: "text-cyber" },
              { year: "Present", event: "Quantum Future", color: "text-quantum" },
            ].map((item) => (
              <div key={item.year} className="exhibit-card rounded-xl p-6">
                <p className={`text-4xl font-bold ${item.color} mb-2`}>{item.year}</p>
                <p className="text-sm text-muted-foreground">{item.event}</p>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <Button
            onClick={onExplore}
            size="lg"
            className="text-lg px-8 py-6 bg-cyber hover:bg-cyber/90 text-background font-bold tracking-wide hologram-border animate-pulse-glow"
          >
            <Shield className="mr-2 w-6 h-6" />
            Begin Your Journey
          </Button>

          {/* Museum Info */}
          <p className="text-sm text-muted-foreground italic">
            "A place where technology, humanity, and history converge"
          </p>
        </div>
      </div>
    </section>
  );
};
