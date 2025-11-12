import { Shield, Cpu, Lock, Heart, Rocket, Archive } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigationItems = [
  { id: "entrance", label: "Entrance", icon: Shield },
  { id: "innovation", label: "Innovation Gallery", icon: Cpu },
  { id: "vault", label: "Guardian Vault", icon: Lock },
  { id: "humanity", label: "Humanity Wing", icon: Heart },
  { id: "future", label: "Future Chamber", icon: Rocket },
  { id: "archive", label: "Infinity Archive", icon: Archive },
];

interface MuseumNavProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export const MuseumNav = ({ activeSection, onNavigate }: MuseumNavProps) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-cyber glow-cyber" />
            <h1 className="text-2xl font-bold tracking-wider">
              <span className="text-cyber glow-cyber">SG</span>
              <span className="text-muted-foreground"> VIRTUAL MUSEUM</span>
            </h1>
          </div>
          
          <div className="hidden md:flex items-center gap-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <Button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  variant="ghost"
                  className={`relative group ${
                    isActive 
                      ? "text-cyber border border-cyber/50" 
                      : "text-muted-foreground hover:text-cyber"
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyber glow-cyber" />
                  )}
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};
