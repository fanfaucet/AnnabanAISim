import { useSimulation, Project } from '@/lib/simulation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ProjectsPanel() {
  const { projects } = useSimulation();

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'Planning': return 'text-blue-400 border-blue-400/20 bg-blue-400/10';
      case 'Development': return 'text-amber-400 border-amber-400/20 bg-amber-400/10';
      case 'Testing': return 'text-purple-400 border-purple-400/20 bg-purple-400/10';
      case 'Deployed': return 'text-green-400 border-green-400/20 bg-green-400/10';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <Card className="h-full bg-card border-white/5 backdrop-blur-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-display flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          Active Projects
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-2">
        {projects.map(project => (
          <div key={project.id} className="p-3 rounded-lg border border-white/5 bg-black/20 hover:bg-black/40 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-mono font-bold text-sm">{project.name}</h3>
                <div className="flex gap-2 mt-1">
                  <Badge variant="outline" className={cn("text-[10px] h-5", getStatusColor(project.status))}>
                    {project.status}
                  </Badge>
                  {project.risk > 20 && (
                    <Badge variant="destructive" className="text-[10px] h-5 bg-red-900/20 border-red-500/50 text-red-400">
                      RISK: {project.risk.toFixed(0)}%
                    </Badge>
                  )}
                </div>
              </div>
              <span className="text-xs font-mono text-muted-foreground">{project.completion.toFixed(0)}%</span>
            </div>
            <Progress value={project.completion} className="h-1.5 bg-white/5 [&>div]:bg-primary" />
            <div className="mt-2 flex justify-between items-center text-[10px] text-muted-foreground">
              <span>Teams: {project.teams.join(', ')}</span>
              <span className="font-mono">ID: {project.id.toUpperCase()}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
