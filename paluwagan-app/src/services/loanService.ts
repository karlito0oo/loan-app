import { Loan, LoanPayment, LoanPaymentType } from '../types';
import { mockLoans, mockLoanPayments } from '../mocks/loans';
import {
  calculateMonthlyInterest,
  calculateMonthlyRepayment,
  calculateNewBalance,
} from '../utils/loanCalculations';

const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

let loansData = [...mockLoans];
let loanPaymentsData = [...mockLoanPayments];

export const loanService = {
  /**
   * Get all loans
   */
  getAll: async (): Promise<Loan[]> => {
    await delay();
    return [...loansData];
  },

  /**
   * Get loans by member ID
   */
  getLoansByMember: async (memberId: string): Promise<Loan[]> => {
    await delay();
    return loansData.filter(loan => loan.memberId === memberId);
  },

  /**
   * Get loan by ID
   */
  getLoanById: async (loanId: string): Promise<Loan | undefined> => {
    await delay();
    return loansData.find(loan => loan.id === loanId);
  },

  /**
   * Add a new loan
   */
  addLoan: async (
    memberId: string,
    memberName: string,
    principalAmount: number,
    monthlyInterestRate: number,
    loanTermMonths: number = 12
  ): Promise<Loan> => {
    await delay();

    const monthlyInterestAmount = calculateMonthlyInterest(principalAmount, monthlyInterestRate);
    const monthlyRepaymentAmount = calculateMonthlyRepayment(
      principalAmount,
      monthlyInterestRate,
      loanTermMonths
    );

    const newLoan: Loan = {
      id: `loan${Date.now()}`,
      memberId,
      memberName,
      principalAmount,
      monthlyInterestRate,
      monthlyInterestAmount,
      monthlyRepaymentAmount,
      remainingBalance: principalAmount,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
    };

    loansData.push(newLoan);
    return newLoan;
  },

  /**
   * Record a loan payment
   */
  recordLoanPayment: async (
    loanId: string,
    amount: number,
    paymentType: LoanPaymentType
  ): Promise<{ loan: Loan; payment: LoanPayment }> => {
    await delay();

    const loanIndex = loansData.findIndex(l => l.id === loanId);
    if (loanIndex === -1) {
      throw new Error('Loan not found');
    }

    const loan = loansData[loanIndex];
    const monthlyInterest = calculateMonthlyInterest(loan.remainingBalance, loan.monthlyInterestRate);

    const { newBalance, principalPaid, interestPaid } = calculateNewBalance(
      loan.remainingBalance,
      amount,
      monthlyInterest,
      paymentType
    );

    // Create payment record
    const payment: LoanPayment = {
      id: `pay${Date.now()}`,
      loanId,
      amount,
      paymentType,
      date: new Date().toISOString().split('T')[0],
      principalPaid,
      interestPaid,
      balanceAfter: newBalance,
    };

    loanPaymentsData.push(payment);

    // Update loan
    loansData[loanIndex] = {
      ...loan,
      remainingBalance: newBalance,
      status: newBalance === 0 ? 'fully_paid' : 'active',
      monthlyInterestAmount: newBalance === 0 ? 0 : calculateMonthlyInterest(newBalance, loan.monthlyInterestRate),
    };

    return {
      loan: loansData[loanIndex],
      payment,
    };
  },

  /**
   * Get payment history for a loan
   */
  getLoanPaymentHistory: async (loanId: string): Promise<LoanPayment[]> => {
    await delay();
    return loanPaymentsData
      .filter(payment => payment.loanId === loanId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },

  /**
   * Get all payment history for a member
   */
  getMemberPaymentHistory: async (memberId: string): Promise<LoanPayment[]> => {
    await delay();
    const memberLoans = loansData.filter(loan => loan.memberId === memberId);
    const loanIds = memberLoans.map(loan => loan.id);
    
    return loanPaymentsData
      .filter(payment => loanIds.includes(payment.loanId))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },

  /**
   * Delete a loan (admin only)
   */
  deleteLoan: async (loanId: string): Promise<void> => {
    await delay();
    loansData = loansData.filter(loan => loan.id !== loanId);
    loanPaymentsData = loanPaymentsData.filter(payment => payment.loanId !== loanId);
  },

  /**
   * Get loan statistics
   */
  getLoanStats: async (): Promise<{
    totalActiveLoans: number;
    totalOutstandingBalance: number;
    totalMonthlyInterestDue: number;
  }> => {
    await delay();
    const activeLoans = loansData.filter(loan => loan.status === 'active');
    
    return {
      totalActiveLoans: activeLoans.length,
      totalOutstandingBalance: activeLoans.reduce((sum, loan) => sum + loan.remainingBalance, 0),
      totalMonthlyInterestDue: activeLoans.reduce((sum, loan) => sum + loan.monthlyInterestAmount, 0),
    };
  },
};
