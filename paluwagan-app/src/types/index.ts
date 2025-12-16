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
  proofUrl?: string; // URL or file path to payment proof (admin only)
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

export type LoanStatus = 'active' | 'fully_paid';

export type LoanPaymentType = 'interest_only' | 'partial' | 'full_monthly' | 'full_payoff';

export interface Loan {
  id: string;
  memberId: string;
  memberName: string;
  principalAmount: number;
  monthlyInterestRate: number; // percentage
  monthlyInterestAmount: number;
  monthlyRepaymentAmount: number;
  remainingBalance: number;
  status: LoanStatus;
  createdAt: string;
  lastPaymentDate?: string; // Track last payment to determine overdue
}

export interface LoanPayment {
  id: string;
  loanId: string;
  amount: number;
  paymentType: LoanPaymentType;
  date: string;
  principalPaid: number;
  interestPaid: number;
  balanceAfter: number;
  proofUrl?: string; // URL or file path to payment proof (admin only)
}
