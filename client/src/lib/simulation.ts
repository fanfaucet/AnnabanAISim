import { useState, useEffect, useCallback } from 'react';

export interface Project {
  id: string;
  name: string;
  status: 'Planning' | 'Development' | 'Testing' | 'Deployed';
  completion: number;
  risk: number;
  teams: string[];
}

export interface Negotiation {
  id: string;
  partyA: string;
  partyB: string;
  topic: string;
  status: 'Active' | 'Stalled' | 'Concluded';
  probability: number;
  lastUpdate: string;
  aiInsight: string;
}

export interface DDSLog {
  id: string;
  timestamp: string;
  documentId: string;
  type: 'CONTRACT' | 'BLUEPRINT' | 'MEMO' | 'DIRECTIVE';
  source: string;
  destination: string;
  status: 'DISPATCHED' | 'RECEIVED' | 'PENDING' | 'ERROR';
}

export interface SystemAlert {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARNING' | 'CRITICAL';
  module: 'SPARK' | 'DDS' | 'AETHER' | 'ANNABAN';
  message: string;
}

// Mock Data Generators
const TEAMS = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Omega', 'Zeta'];
const PROJECTS = ['Project Aether', 'Skyline Protocol', 'Deep Dive', 'Neural Link', 'Quantum Bridge'];
const TOPICS = ['Resource Allocation', 'Timeline Extension', 'Budget Increase', 'Security Clearance', 'API Access'];

export function useSimulation() {
  const [projects, setProjects] = useState<Project[]>([
    { id: 'p1', name: 'Project Aether', status: 'Development', completion: 45, risk: 12, teams: ['Alpha', 'Gamma'] },
    { id: 'p2', name: 'Skyline Protocol', status: 'Planning', completion: 10, risk: 5, teams: ['Beta'] },
    { id: 'p3', name: 'Deep Dive', status: 'Testing', completion: 88, risk: 25, teams: ['Omega', 'Zeta'] },
  ]);

  const [negotiations, setNegotiations] = useState<Negotiation[]>([
    { id: 'n1', partyA: 'Alpha', partyB: 'Beta', topic: 'Resource Allocation', status: 'Active', probability: 65, lastUpdate: new Date().toISOString(), aiInsight: 'Recommend compromise on budget cap.' },
  ]);

  const [ddsLogs, setDdsLogs] = useState<DDSLog[]>([]);
  const [alerts, setAlerts] = useState<SystemAlert[]>([]);
  const [isLive, setIsLive] = useState(true);

  const addLog = useCallback((log: DDSLog) => {
    setDdsLogs(prev => [log, ...prev].slice(0, 50));
  }, []);

  const addAlert = useCallback((alert: SystemAlert) => {
    setAlerts(prev => [alert, ...prev].slice(0, 50));
  }, []);

  // Simulation Loop
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const rand = Math.random();

      // 1. Update Projects
      if (rand > 0.7) {
        setProjects(prev => prev.map(p => {
          const change = Math.random() > 0.5 ? 1 : 0;
          let newCompletion = p.completion + change;
          if (newCompletion > 100) newCompletion = 100;
          
          // Random risk fluctuation
          const riskChange = (Math.random() - 0.5) * 2;
          let newRisk = Math.max(0, Math.min(100, p.risk + riskChange));

          return { ...p, completion: newCompletion, risk: newRisk };
        }));
      }

      // 2. DDS Traffic
      if (rand > 0.5) {
        const types = ['CONTRACT', 'BLUEPRINT', 'MEMO', 'DIRECTIVE'] as const;
        const sources = ['HQ', 'Field Ops', 'AI Core', 'Legal'];
        const dests = ['Team Alpha', 'Team Beta', 'Archive', 'Director'];
        
        addLog({
          id: Math.random().toString(36).substr(2, 9),
          timestamp: new Date().toISOString(),
          documentId: `DOC-${Math.floor(Math.random() * 1000)}`,
          type: types[Math.floor(Math.random() * types.length)],
          source: sources[Math.floor(Math.random() * sources.length)],
          destination: dests[Math.floor(Math.random() * dests.length)],
          status: Math.random() > 0.1 ? 'DISPATCHED' : 'PENDING'
        });
      }

      // 3. System Alerts
      if (rand > 0.8) {
        const modules = ['SPARK', 'DDS', 'AETHER', 'ANNABAN'] as const;
        const levels = ['INFO', 'WARNING', 'CRITICAL'] as const;
        const messages = [
          'Packet latency detected',
          'Neural optimization complete',
          'Unauthorized access attempt',
          'Resource threshold reached',
          'New predictive model generated'
        ];

        addAlert({
          id: Math.random().toString(36).substr(2, 9),
          timestamp: new Date().toISOString(),
          module: modules[Math.floor(Math.random() * modules.length)],
          level: Math.random() > 0.9 ? 'CRITICAL' : Math.random() > 0.7 ? 'WARNING' : 'INFO',
          message: messages[Math.floor(Math.random() * messages.length)]
        });
      }

    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [isLive, addLog, addAlert]);

  return {
    projects,
    negotiations,
    ddsLogs,
    alerts,
    isLive,
    toggleSimulation: () => setIsLive(!isLive)
  };
}
