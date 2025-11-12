import { Lock, Shield, Layers, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import vaultImage from "@/assets/guardian-vault.jpg";

const securityEvolution = [
  {
    era: "Traditional Firewalls",
    year: "2000s",
    description: "Basic perimeter defense",
  },
  {
    era: "Advanced Threat Detection",
    year: "2010s",
    description: "Behavioral analysis and AI monitoring",
  },
  {
    era: "Quantum Neural Fabric",
    year: "Present",
    description: "Next-gen quantum-powered protection",
  },
];

const guardianPillars = [
  {
    title: "Serve",
    description: "Dedicated to protecting digital infrastructure and empowering users with security tools",
    icon: Shield,
    color: "text-cyber",
  },
  {
    title: "Guide",
    description: "Educating and leading the way in cybersecurity best practices and innovation",
    icon: Layers,
    color: "text-gold",
  },
  {
    title: "Protect",
    description: "Implementing quantum-level defense systems to safeguard humanity's digital future",
    icon: Lock,
    color: "text-quantum",
  },
];

export const GuardianVault = () => {
  return (
    <section className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <Lock className="w-16 h-16 mx-auto text-quantum glow-quantum animate-pulse-glow" />
          <h2 className="text-5xl font-bold">
            <span className="text-quantum glow-quantum">Guardian</span> Vault
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The evolution of cybersecurity and the birth of quantum protection
          </p>
        </div>

        {/* Vault Visualization */}
        <div className="mb-16 glass-panel rounded-3xl overflow-hidden hologram-border relative">
          <div className="absolute inset-0">
            <img 
              src={vaultImage} 
              alt="Guardian Vault" 
              className="w-full h-full object-cover opacity-30"
            />
          </div>
          <div className="relative z-10 p-12 text-center space-y-6">
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-4 border-cyber hologram-border animate-pulse-glow">
              <Shield className="w-16 h-16 text-cyber glow-cyber" />
            </div>
            <h3 className="text-4xl font-bold text-cyber glow-cyber">
              Quantum Neural Fabric
            </h3>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The ultimate defense system combining quantum computing, neural networks, 
              and real-time threat intelligence to protect the digital realm
            </p>
            <div className="flex items-center justify-center gap-8 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-cyber glow-cyber">99.9%</p>
                <p className="text-sm text-muted-foreground">Threat Prevention</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <p className="text-3xl font-bold text-quantum glow-quantum">∞</p>
                <p className="text-sm text-muted-foreground">Quantum Processing</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <p className="text-3xl font-bold text-gold glow-gold">24/7</p>
                <p className="text-sm text-muted-foreground">Active Protection</p>
              </div>
            </div>
          </div>
        </div>

        {/* Security Evolution Timeline */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-8 text-foreground">
            Evolution of Cybersecurity
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {securityEvolution.map((item, index) => (
              <div 
                key={index}
                className="exhibit-card rounded-xl p-6 text-center space-y-3"
              >
                <p className="text-sm text-gold font-semibold">{item.year}</p>
                <p className="text-xl font-bold text-foreground">{item.era}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Guardian Pillars */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-8 text-foreground">
            TRINITY AI's Three Pillars
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {guardianPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Card 
                  key={index}
                  className="exhibit-card border-0 hover:scale-105 transition-transform duration-300"
                >
                  <CardHeader className="text-center">
                    <Icon className={`w-12 h-12 mx-auto mb-4 ${pillar.color} glow-cyber`} />
                    <CardTitle className={`text-2xl ${pillar.color}`}>
                      {pillar.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-muted-foreground text-center leading-relaxed">
                      {pillar.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Central Vault Sigil */}
        <div className="mt-16 text-center glass-panel rounded-2xl p-12">
          <div className="relative inline-block">
            <Shield className="w-24 h-24 text-cyber glow-cyber animate-pulse-glow" />
            <div className="absolute -inset-8 border-2 border-cyber/30 rounded-full animate-ping" />
            <div className="absolute -inset-12 border border-quantum/20 rounded-full animate-pulse" />
          </div>
          <p className="mt-8 text-lg text-muted-foreground">
            <span className="text-cyber font-semibold">SG Sigil:</span> 
            {" "}The eternal guardian of digital consciousness
          </p>
        </div>
      </div>
    </section>
  );
};
