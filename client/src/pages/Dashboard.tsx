import { MainLayout } from '@/components/layout/MainLayout';
import { ProjectsPanel } from '@/components/modules/ProjectsPanel';
import { DDSPanel } from '@/components/modules/DDSPanel';
import { AICoreConsole } from '@/components/modules/AICorePanel';
import { NegotiationsPanel } from '@/components/modules/NegotiationsPanel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlayCircle, PauseCircle, BrainCircuit, Globe } from 'lucide-react';
import { useSimulation } from '@/lib/simulation';
import generatedImage from '@assets/generated_images/abstract_sci-fi_ai_neural_network_core_visualization.png';

export default function Dashboard() {
  const { isLive, toggleSimulation } = useSimulation();

  return (
    <MainLayout>
      <div className="grid grid-cols-12 gap-6 h-full">
        
        {/* Header / Status Bar */}
        <div className="col-span-12 flex justify-between items-center mb-2">
          <div>
            <h2 className="text-2xl font-display font-bold text-white">Command Center</h2>
            <p className="text-muted-foreground text-sm font-mono">System Integrity: 98.4% | Connected Nodes: 42</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="font-mono text-xs py-1 px-3 border-green-500/50 text-green-400 bg-green-500/10 animate-pulse">
              LIVE CONNECTION
            </Badge>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={toggleSimulation}
              className="border-primary/50 text-primary hover:bg-primary/10 hover:text-primary"
            >
              {isLive ? <PauseCircle className="w-4 h-4 mr-2" /> : <PlayCircle className="w-4 h-4 mr-2" />}
              {isLive ? 'PAUSE SIMULATION' : 'RESUME SIMULATION'}
            </Button>
          </div>
        </div>

        {/* Row 1: Main Visual + Key Stats */}
        <div className="col-span-12 lg:col-span-8 grid grid-rows-[300px_1fr] gap-6">
          {/* AetherOS Visualizer */}
          <Card className="relative overflow-hidden border-none shadow-2xl shadow-primary/5 group">
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80 z-10" />
            <img 
              src={generatedImage} 
              alt="AI Core" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-10000 ease-linear"
            />
            <div className="relative z-20 p-6 flex flex-col justify-between h-full">
              <div className="flex justify-between items-start">
                <Badge className="bg-black/60 border border-white/10 backdrop-blur text-xs font-mono">AETHER.OS::COGNITIVE_LAYER</Badge>
                <Globe className="w-6 h-6 text-primary animate-spin-slow opacity-50" />
              </div>
              <div className="space-y-2">
                <h3 className="text-4xl font-display font-bold text-white tracking-tighter drop-shadow-lg">
                  ANNABAN<span className="text-primary">AI</span>
                </h3>
                <p className="text-lg text-gray-300 max-w-md drop-shadow-md">
                  Autonomous negotiation protocols active. Predictive risk modeling engaged. Awaiting human oversight for critical directives.
                </p>
                <div className="flex gap-2 mt-4">
                  <Button className="bg-primary text-black hover:bg-primary/90 font-bold">
                    <BrainCircuit className="w-4 h-4 mr-2" />
                    Analyze System
                  </Button>
                  <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    View Logs
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Console Output + Negotiations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
             <AICoreConsole />
             <NegotiationsPanel />
          </div>
        </div>

        {/* Right Column: Modules */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <ProjectsPanel />
          <DDSPanel />
        </div>

      </div>
    </MainLayout>
  );
}
