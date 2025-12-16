export type UserRole = 'admin' | 'member';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  shares: number;
  joinDate: string;
  status: 'active' | 'inactive';
}

export interface ShareValue {
  id: string;
  value: number;
  effectiveDate: string;
  updatedBy: string;
}

export interface Contribution {
  id: string;
  memberId: string;
  memberName: string;
  month: string;
  year: number;
  shares: number;
  shareValue: number;
  totalAmount: number;
  status: 'paid' | 'unpaid' | 'partial';
  paidDate?: string;
  paidAmount?: number;
  notes?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

export interface DashboardStats {
  totalMembers: number;
  activeMembers: number;
  totalShares: number;
  currentShareValue: number;
  monthlyContributionsTotal: number;
  paidContributions: number;
  unpaidContributions: number;
}
