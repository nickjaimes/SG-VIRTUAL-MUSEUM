import { useState } from "react";
import { MuseumNav } from "@/components/MuseumNav";
import { EntranceHall } from "@/components/EntranceHall";
import { InnovationGallery } from "@/components/InnovationGallery";
import { GuardianVault } from "@/components/GuardianVault";

const Index = () => {
  const [activeSection, setActiveSection] = useState("entrance");

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    // Smooth scroll to section
    const element = document.getElementById(section);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const handleExplore = () => {
    handleNavigate("innovation");
  };

  return (
    <div className="min-h-screen bg-background">
      <MuseumNav activeSection={activeSection} onNavigate={handleNavigate} />
      
      <div id="entrance">
        <EntranceHall onExplore={handleExplore} />
      </div>

      <div id="innovation">
        <InnovationGallery />
      </div>

      <div id="vault">
        <GuardianVault />
      </div>

      {/* Placeholder sections for future development */}
      <div id="humanity" className="min-h-screen flex items-center justify-center glass-panel m-8 rounded-3xl">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold text-gold glow-gold">Humanity Wing</h2>
          <p className="text-xl text-muted-foreground">Coming Soon</p>
        </div>
      </div>

      <div id="future" className="min-h-screen flex items-center justify-center glass-panel m-8 rounded-3xl">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold text-quantum glow-quantum">Future Chamber</h2>
          <p className="text-xl text-muted-foreground">Coming Soon</p>
        </div>
      </div>

      <div id="archive" className="min-h-screen flex items-center justify-center glass-panel m-8 rounded-3xl">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold text-cyber glow-cyber">Infinity Archive</h2>
          <p className="text-xl text-muted-foreground">Coming Soon</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2024 SAFEWAY GUARDIAN Virtual Museum | Guided by TRINITY AI
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
