import { useSimulation, Negotiation } from '@/lib/simulation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Handshake, TrendingUp, Brain } from 'lucide-react';
import { cn } from '@/lib/utils';

export function NegotiationsPanel() {
  const { negotiations } = useSimulation();

  return (
    <Card className="h-full bg-card border-white/5 backdrop-blur-sm">
      <CardHeader className="pb-2 border-b border-white/5">
        <CardTitle className="text-lg font-display flex items-center gap-2">
          <Handshake className="w-4 h-4 text-secondary" />
          Active Negotiations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        {negotiations.map(neg => (
          <div key={neg.id} className="p-4 rounded-lg border border-white/5 bg-black/20 relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-mono font-bold text-sm text-white">{neg.topic}</h3>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                    <span className="text-white">{neg.partyA}</span>
                    <span className="text-secondary">vs</span>
                    <span className="text-white">{neg.partyB}</span>
                  </div>
                </div>
                <Badge variant="outline" className={cn(
                  "text-[10px]",
                  neg.status === 'Active' ? "border-green-500/50 text-green-400" : "border-white/20 text-muted-foreground"
                )}>
                  {neg.status}
                </Badge>
              </div>

              <div className="space-y-1 mb-3">
                <div className="flex justify-between text-[10px] uppercase font-bold tracking-wider">
                  <span className="text-muted-foreground">Win Probability</span>
                  <span className={cn(
                    neg.probability > 70 ? "text-green-400" :
                    neg.probability > 40 ? "text-amber-400" : "text-red-400"
                  )}>{neg.probability}%</span>
                </div>
                <Progress value={neg.probability} className="h-1 bg-white/5 [&>div]:bg-secondary" />
              </div>

              <div className="flex gap-2 items-start p-2 rounded bg-secondary/10 border border-secondary/20">
                <Brain className="w-3 h-3 text-secondary mt-0.5 shrink-0" />
                <p className="text-[10px] text-secondary-foreground/80 leading-tight">
                  <span className="font-bold text-secondary">AI INSIGHT:</span> {neg.aiInsight}
                </p>
              </div>
            </div>
          </div>
        ))}
        {negotiations.length === 0 && (
          <div className="text-center text-muted-foreground text-xs py-4">
            No active negotiations.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
