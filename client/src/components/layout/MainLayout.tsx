import React from 'react';
import { cn } from '@/lib/utils';
import { Activity, Database, MessageSquare, Shield, Terminal, LayoutDashboard } from 'lucide-react';
import { Link, useLocation } from 'wouter';

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const [location] = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: 'Command Center', href: '/' },
    { icon: Activity, label: 'Projects & Ops', href: '/projects' },
    { icon: MessageSquare, label: 'Negotiations', href: '/negotiations' },
    { icon: Database, label: 'DDS Registry', href: '/dds' },
    { icon: Terminal, label: 'AnnabanAI Core', href: '/core' },
    { icon: Shield, label: 'AetherOS Status', href: '/status' },
  ];

  return (
    <div className={cn("w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col font-mono", className)}>
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-xl font-display font-bold text-primary tracking-wider">
          ANNABAN<span className="text-white">AI</span>
        </h1>
        <p className="text-xs text-muted-foreground mt-1">STUDIO AGENT v1.0</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <div className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-md text-sm transition-all cursor-pointer hover:bg-sidebar-accent/50 group",
              location === item.href ? "bg-sidebar-accent text-primary border-l-2 border-primary" : "text-muted-foreground hover:text-white"
            )}>
              <item.icon className={cn("w-4 h-4 transition-colors", location === item.href ? "text-primary" : "text-muted-foreground group-hover:text-white")} />
              <span>{item.label}</span>
            </div>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="bg-black/40 p-3 rounded border border-white/5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-green-500 font-bold">SYSTEM ONLINE</span>
          </div>
          <div className="text-[10px] text-muted-foreground space-y-1">
            <p>CPU: 12%</p>
            <p>MEM: 4.2TB / 128TB</p>
            <p>NET: 450 Gbps</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30">
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.03),transparent_70%)]" />
        <div className="absolute inset-0 pointer-events-none scanline opacity-20" />
        <div className="relative z-10 p-8 min-h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
