// Loan calculation utilities

/**
 * Calculate monthly interest amount
 */
export const calculateMonthlyInterest = (
  principalAmount: number,
  monthlyInterestRate: number
): number => {
  return principalAmount * (monthlyInterestRate / 100);
};

/**
 * Calculate monthly repayment amount (interest + principal portion)
 * For simplicity, we'll use interest + a fixed principal portion
 * In real scenarios, this could be based on amortization schedule
 */
export const calculateMonthlyRepayment = (
  principalAmount: number,
  monthlyInterestRate: number,
  loanTermMonths: number = 12 // default 12 months if not specified
): number => {
  const monthlyInterest = calculateMonthlyInterest(principalAmount, monthlyInterestRate);
  const principalPortion = principalAmount / loanTermMonths;
  return monthlyInterest + principalPortion;
};

/**
 * Calculate new balance after payment
 */
export const calculateNewBalance = (
  currentBalance: number,
  paymentAmount: number,
  monthlyInterest: number,
  paymentType: 'interest_only' | 'partial' | 'full_monthly' | 'full_payoff'
): { newBalance: number; principalPaid: number; interestPaid: number } => {
  let principalPaid = 0;
  let interestPaid = 0;
  let newBalance = currentBalance;

  switch (paymentType) {
    case 'interest_only':
      interestPaid = Math.min(paymentAmount, monthlyInterest);
      principalPaid = 0;
      newBalance = currentBalance; // balance unchanged
      break;

    case 'partial':
      // First cover interest, then apply remainder to principal
      interestPaid = Math.min(paymentAmount, monthlyInterest);
      principalPaid = Math.max(0, paymentAmount - interestPaid);
      newBalance = Math.max(0, currentBalance - principalPaid);
      break;

    case 'full_monthly':
      // Pay full monthly amount (interest + principal portion)
      interestPaid = monthlyInterest;
      principalPaid = Math.max(0, paymentAmount - interestPaid);
      newBalance = Math.max(0, currentBalance - principalPaid);
      break;

    case 'full_payoff':
      // Pay remaining balance + current interest
      interestPaid = monthlyInterest;
      principalPaid = currentBalance;
      newBalance = 0;
      break;
  }

  return {
    newBalance: Math.max(0, newBalance),
    principalPaid,
    interestPaid,
  };
};

/**
 * Validate payment amount
 */
export const validatePaymentAmount = (
  amount: number,
  currentBalance: number,
  monthlyInterest: number,
  paymentType: 'interest_only' | 'partial' | 'full_monthly' | 'full_payoff'
): { isValid: boolean; error?: string } => {
  if (amount <= 0) {
    return { isValid: false, error: 'Payment amount must be greater than 0' };
  }

  switch (paymentType) {
    case 'interest_only':
      if (amount > monthlyInterest) {
        return { isValid: false, error: 'Interest-only payment cannot exceed monthly interest' };
      }
      break;

    case 'partial':
      if (amount <= monthlyInterest) {
        return { isValid: false, error: 'Partial payment must be greater than monthly interest' };
      }
      if (amount >= currentBalance + monthlyInterest) {
        return { isValid: false, error: 'Partial payment cannot exceed total balance + interest. Use full payoff instead.' };
      }
      break;

    case 'full_payoff':
      const totalPayoff = currentBalance + monthlyInterest;
      if (amount < totalPayoff) {
        return { isValid: false, error: `Full payoff requires ₱${totalPayoff.toLocaleString()}` };
      }
      break;
  }

  return { isValid: true };
};

/**
 * Get suggested payment amount based on payment type
 */
export const getSuggestedPaymentAmount = (
  principalAmount: number,
  currentBalance: number,
  monthlyInterestRate: number,
  paymentType: 'interest_only' | 'partial' | 'full_monthly' | 'full_payoff',
  loanTermMonths: number = 12
): number => {
  const monthlyInterest = calculateMonthlyInterest(currentBalance, monthlyInterestRate);
  
  switch (paymentType) {
    case 'interest_only':
      return monthlyInterest;

    case 'full_monthly':
      return calculateMonthlyRepayment(principalAmount, monthlyInterestRate, loanTermMonths);

    case 'full_payoff':
      return currentBalance + monthlyInterest;

    case 'partial':
    default:
      return 0; // User must enter manually
  }
};
