import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Role {
  id: string;
  title: string;
  clientName: string;
  experience: string;
  location: string;
  ctcRange: string;
  fullDescription: string;
  requiredSkills: string[];
  noticePeriod: string;
  interviewProcess: string;
  commissionRange: string;
  status: 'Active' | 'Closed' | 'On Hold';
  priority: 'High' | 'Medium' | 'Low';
  postedDate: string;
}

const SEED_ROLES: Role[] = [
  {
    id: 'role001',
    title: 'Senior Software Engineer',
    clientName: 'TechCorp Solutions Pvt Ltd',
    experience: '5-8 years',
    location: 'Bangalore, Karnataka',
    ctcRange: '₹25L - ₹40L',
    fullDescription: 'We are looking for a Senior Software Engineer to join our growing engineering team. You will be responsible for designing, developing, and maintaining scalable backend services and APIs. You will work closely with product managers, designers, and other engineers to deliver high-quality software solutions.',
    requiredSkills: ['Node.js', 'TypeScript', 'React', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes'],
    noticePeriod: '30-60 days preferred',
    interviewProcess: 'Round 1: Technical Screening (1hr) → Round 2: System Design (1hr) → Round 3: Coding Challenge (2hr) → Round 4: HR & Culture Fit (30min)',
    commissionRange: '20% - 50%',
    status: 'Active',
    priority: 'High',
    postedDate: '2026-02-01',
  },
  {
    id: 'role002',
    title: 'Product Manager',
    clientName: 'InnovateTech India',
    experience: '4-7 years',
    location: 'Mumbai, Maharashtra',
    ctcRange: '₹20L - ₹35L',
    fullDescription: 'We are seeking an experienced Product Manager to lead our product strategy and roadmap. You will work with cross-functional teams to define product vision, gather requirements, and drive product development from ideation to launch. Strong analytical skills and customer empathy are essential.',
    requiredSkills: ['Product Strategy', 'Agile/Scrum', 'Data Analysis', 'Stakeholder Management', 'Roadmapping', 'SQL', 'Figma'],
    noticePeriod: '45-60 days preferred',
    interviewProcess: 'Round 1: Product Case Study (1hr) → Round 2: Analytical Assessment (1hr) → Round 3: Leadership Interview (45min) → Round 4: CEO Round (30min)',
    commissionRange: '20% - 50%',
    status: 'Active',
    priority: 'High',
    postedDate: '2026-02-05',
  },
  {
    id: 'role003',
    title: 'UX/UI Designer',
    clientName: 'DesignFirst Studios',
    experience: '3-6 years',
    location: 'Hyderabad, Telangana',
    ctcRange: '₹15L - ₹25L',
    fullDescription: 'We are looking for a talented UX/UI Designer to create beautiful and intuitive user experiences. You will conduct user research, create wireframes and prototypes, and collaborate with developers to implement designs. A strong portfolio demonstrating your design process is required.',
    requiredSkills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Design Systems', 'HTML/CSS', 'Motion Design'],
    noticePeriod: '30 days preferred',
    interviewProcess: 'Round 1: Portfolio Review (1hr) → Round 2: Design Challenge (2hr take-home) → Round 3: Design Critique (1hr) → Round 4: Culture Fit (30min)',
    commissionRange: '20% - 50%',
    status: 'Active',
    priority: 'Medium',
    postedDate: '2026-02-08',
  },
  {
    id: 'role004',
    title: 'Data Scientist',
    clientName: 'Analytics Pro Ltd',
    experience: '3-5 years',
    location: 'Pune, Maharashtra',
    ctcRange: '₹18L - ₹30L',
    fullDescription: 'Join our data science team to build machine learning models and derive actionable insights from large datasets. You will work on predictive analytics, NLP, and computer vision projects. Experience with production ML systems is a plus.',
    requiredSkills: ['Python', 'Machine Learning', 'TensorFlow/PyTorch', 'SQL', 'Statistics', 'Data Visualization', 'MLOps'],
    noticePeriod: '30-45 days preferred',
    interviewProcess: 'Round 1: Technical Screening (1hr) → Round 2: ML Case Study (2hr) → Round 3: Statistics & Probability (1hr) → Round 4: Manager Round (30min)',
    commissionRange: '20% - 50%',
    status: 'Active',
    priority: 'Medium',
    postedDate: '2026-02-10',
  },
  {
    id: 'role005',
    title: 'DevOps Engineer',
    clientName: 'CloudScale Technologies',
    experience: '4-7 years',
    location: 'Chennai, Tamil Nadu',
    ctcRange: '₹22L - ₹38L',
    fullDescription: 'We need a skilled DevOps Engineer to manage our cloud infrastructure and CI/CD pipelines. You will be responsible for automating deployments, monitoring systems, and ensuring high availability of our services.',
    requiredSkills: ['AWS/GCP/Azure', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins/GitLab CI', 'Linux', 'Python/Bash'],
    noticePeriod: '30-60 days preferred',
    interviewProcess: 'Round 1: Technical Screening (1hr) → Round 2: Infrastructure Design (1hr) → Round 3: Hands-on Lab (2hr) → Round 4: HR Round (30min)',
    commissionRange: '20% - 50%',
    status: 'Closed',
    priority: 'Low',
    postedDate: '2026-01-20',
  },
];

interface RolesContextType {
  roles: Role[];
  addRole: (role: Omit<Role, 'id'>) => void;
  updateRole: (id: string, updates: Partial<Role>) => void;
  deleteRole: (id: string) => void;
  toggleRoleStatus: (id: string) => void;
  getRoleById: (id: string) => Role | undefined;
}

const RolesContext = createContext<RolesContextType | undefined>(undefined);

export function RolesProvider({ children }: { children: ReactNode }) {
  const [roles, setRoles] = useState<Role[]>(SEED_ROLES);

  const addRole = (role: Omit<Role, 'id'>) => {
    const newRole: Role = { ...role, id: `role${Date.now()}` };
    setRoles(prev => [newRole, ...prev]);
  };

  const updateRole = (id: string, updates: Partial<Role>) => {
    setRoles(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const deleteRole = (id: string) => {
    setRoles(prev => prev.filter(r => r.id !== id));
  };

  const toggleRoleStatus = (id: string) => {
    setRoles(prev => prev.map(r => {
      if (r.id !== id) return r;
      return { ...r, status: r.status === 'Active' ? 'Closed' : 'Active' };
    }));
  };

  const getRoleById = (id: string) => roles.find(r => r.id === id);

  return (
    <RolesContext.Provider value={{ roles, addRole, updateRole, deleteRole, toggleRoleStatus, getRoleById }}>
      {children}
    </RolesContext.Provider>
  );
}

export function useRoles() {
  const context = useContext(RolesContext);
  if (!context) throw new Error('useRoles must be used within RolesProvider');
  return context;
}
