import { useSimulation, DDSLog } from '@/lib/simulation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText, ArrowRight, Check, Clock, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export function DDSPanel() {
  const { ddsLogs } = useSimulation();

  const getStatusIcon = (status: DDSLog['status']) => {
    switch (status) {
      case 'DISPATCHED': return <Check className="w-3 h-3 text-green-500" />;
      case 'PENDING': return <Clock className="w-3 h-3 text-amber-500" />;
      case 'ERROR': return <AlertCircle className="w-3 h-3 text-red-500" />;
      default: return <FileText className="w-3 h-3 text-muted-foreground" />;
    }
  };

  return (
    <Card className="h-full bg-card border-white/5 flex flex-col">
      <CardHeader className="pb-2 border-b border-white/5">
        <CardTitle className="text-lg font-display flex items-center gap-2">
          <FileText className="w-4 h-4 text-secondary" />
          DDS-Core Dispatch Log
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 flex-1">
        <ScrollArea className="h-[300px] w-full">
          <div className="divide-y divide-white/5">
            {ddsLogs.map(log => (
              <div key={log.id} className="p-3 hover:bg-white/5 transition-colors font-mono text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-primary font-bold">{log.documentId}</span>
                  <span className="text-muted-foreground">{format(new Date(log.timestamp), 'HH:mm:ss')}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <span className="text-white">{log.source}</span>
                  <ArrowRight className="w-3 h-3" />
                  <span className="text-white">{log.destination}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={cn(
                    "px-1.5 py-0.5 rounded text-[10px] font-bold border",
                    log.type === 'CONTRACT' ? "border-blue-500/30 text-blue-400 bg-blue-500/10" :
                    log.type === 'DIRECTIVE' ? "border-red-500/30 text-red-400 bg-red-500/10" :
                    "border-white/10 text-muted-foreground bg-white/5"
                  )}>
                    {log.type}
                  </span>
                  <div className="flex items-center gap-1 uppercase tracking-wider text-[10px]">
                    {getStatusIcon(log.status)}
                    <span className={cn(
                      log.status === 'DISPATCHED' ? "text-green-500" :
                      log.status === 'ERROR' ? "text-red-500" :
                      log.status === 'PENDING' ? "text-amber-500" : "text-muted-foreground"
                    )}>
                      {log.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {ddsLogs.length === 0 && (
              <div className="p-8 text-center text-muted-foreground text-xs">
                No dispatch logs available.
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
