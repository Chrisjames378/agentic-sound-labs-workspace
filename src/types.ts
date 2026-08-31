export type TabType = 
  | 'hero' 
  | 'ecosystem' 
  | 'loop' 
  | 'metrics'
  | 'roadmap' 
  | 'growth' 
  | 'grants' 
  | 'founder' 
  | 'eoi';

export interface AgentInfo {
  id: string;
  number: string;
  name: string;
  role: string;
  description: string;
  capabilities: string[];
  techStack: string;
  status: 'active' | 'standby' | 'processing';
  icon: string;
}

export interface TaskCard {
  id: string;
  code: string;
  title: string;
  status: 'In Review' | 'Completed' | 'In Progress' | 'Backlog';
  category: string;
  assignee: string;
  priority: 'High' | 'Medium' | 'Critical';
  dueDate: string;
}

export interface EOIFormData {
  id?: string;
  artistEntity: string;
  contactEmail: string;
  fundingTarget: string;
  projectScope: string;
  audioStemsCount?: string;
  targetTimeline?: string;
  submittedAt?: string;
}

export interface GrowthTask {
  id: string;
  pillar: 1 | 2 | 3 | 4;
  title: string;
  description: string;
  completed: boolean;
}
