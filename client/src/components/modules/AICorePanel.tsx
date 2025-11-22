import { useSimulation, SystemAlert } from '@/lib/simulation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Terminal, AlertOctagon, Info, ShieldAlert } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export function AICoreConsole() {
  const { alerts } = useSimulation();

  const getLevelIcon = (level: SystemAlert['level']) => {
    switch (level) {
      case 'CRITICAL': return <AlertOctagon className="w-3 h-3 text-red-500" />;
      case 'WARNING': return <ShieldAlert className="w-3 h-3 text-amber-500" />;
      default: return <Info className="w-3 h-3 text-blue-500" />;
    }
  };

  return (
    <Card className="h-full bg-black border-white/10 font-mono flex flex-col shadow-inner shadow-black">
      <CardHeader className="py-2 px-4 border-b border-white/10 bg-white/5">
        <CardTitle className="text-sm font-bold flex items-center gap-2 text-muted-foreground">
          <Terminal className="w-3 h-3" />
          ANNABAN.AI::CONSOLE_OUT
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 flex-1 bg-black relative overflow-hidden">
        {/* CRT Scanline Effect */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_2px,3px_100%]" />
        
        <ScrollArea className="h-[250px] w-full p-4">
          <div className="space-y-1">
            <div className="text-xs text-green-500/50 mb-2">
              System initialized. Watching for events...
            </div>
            {alerts.map(alert => (
              <div key={alert.id} className="flex gap-3 text-xs animate-in fade-in slide-in-from-left-2 duration-300">
                <span className="text-muted-foreground shrink-0">
                  [{format(new Date(alert.timestamp), 'HH:mm:ss.SSS')}]
                </span>
                <span className={cn(
                  "font-bold shrink-0 w-16",
                  alert.module === 'ANNABAN' ? "text-purple-500" :
                  alert.module === 'SPARK' ? "text-blue-500" :
                  alert.module === 'DDS' ? "text-amber-500" : "text-white"
                )}>
                  {alert.module}
                </span>
                <span className={cn(
                  "flex-1",
                  alert.level === 'CRITICAL' ? "text-red-500 font-bold" :
                  alert.level === 'WARNING' ? "text-amber-400" : "text-green-400/80"
                )}>
                  {alert.message}
                </span>
              </div>
            ))}
            <div className="h-4 w-2 bg-green-500/50 animate-pulse mt-2" />
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
