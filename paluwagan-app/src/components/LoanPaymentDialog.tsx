import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  Alert,
  CircularProgress,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';
import { Loan, LoanPaymentType } from '../types';
import { getSuggestedPaymentAmount, validatePaymentAmount } from '../utils/loanCalculations';

interface LoanPaymentDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (amount: number, paymentType: LoanPaymentType) => Promise<void>;
  loan: Loan | null;
}

const paymentTypeOptions = [
  { value: 'interest_only' as LoanPaymentType, label: 'Interest Only' },
  { value: 'partial' as LoanPaymentType, label: 'Partial Payment (> Interest)' },
  { value: 'full_monthly' as LoanPaymentType, label: 'Full Monthly Repayment' },
  { value: 'full_payoff' as LoanPaymentType, label: 'Full Loan Payoff' },
];

const LoanPaymentDialog: React.FC<LoanPaymentDialogProps> = ({
  open,
  onClose,
  onSave,
  loan,
}) => {
  const [paymentType, setPaymentType] = useState<LoanPaymentType>('full_monthly');
  const [amount, setAmount] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (loan && open) {
      const suggested = getSuggestedPaymentAmount(
        loan.principalAmount,
        loan.remainingBalance,
        loan.monthlyInterestRate,
        paymentType
      );
      if (suggested > 0) {
        setAmount(suggested.toString());
      } else {
        setAmount('');
      }
    }
  }, [paymentType, loan, open]);

  const handleSave = async () => {
    if (!loan) return;

    const paymentAmount = parseFloat(amount);

    if (isNaN(paymentAmount) || paymentAmount <= 0) {
      setError('Please enter a valid payment amount');
      return;
    }

    const validation = validatePaymentAmount(
      paymentAmount,
      loan.remainingBalance,
      loan.monthlyInterestAmount,
      paymentType
    );

    if (!validation.isValid) {
      setError(validation.error || 'Invalid payment amount');
      return;
    }

    try {
      setSaving(true);
      setError('');
      await onSave(paymentAmount, paymentType);
      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to record payment');
    } finally {
      setSaving(false);
    }
  };

  const handleClose = () => {
    setPaymentType('full_monthly');
    setAmount('');
    setError('');
    onClose();
  };

  if (!loan) return null;

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Record Loan Payment</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box>
            <Typography variant="body2" color="text.secondary">
              Member: {loan.memberName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Remaining Balance: ₱{loan.remainingBalance.toLocaleString()}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Monthly Interest: ₱{loan.monthlyInterestAmount.toLocaleString()}
            </Typography>
          </Box>

          <FormControl fullWidth>
            <InputLabel>Payment Type</InputLabel>
            <Select
              value={paymentType}
              onChange={(e) => setPaymentType(e.target.value as LoanPaymentType)}
              label="Payment Type"
            >
              {paymentTypeOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Payment Amount (₱)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            inputProps={{ min: 0, step: 100 }}
            required
            helperText={
              paymentType === 'partial'
                ? 'Enter amount greater than monthly interest'
                : 'Amount auto-filled based on payment type'
            }
          />

          <Box sx={{ p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
            <Typography variant="body2" gutterBottom>
              <strong>Payment Type Details:</strong>
            </Typography>
            {paymentType === 'interest_only' && (
              <Typography variant="body2">
                Only the interest will be paid. Principal balance remains unchanged.
              </Typography>
            )}
            {paymentType === 'partial' && (
              <Typography variant="body2">
                Interest is paid first, then excess is applied to principal. Must be greater than monthly interest.
              </Typography>
            )}
            {paymentType === 'full_monthly' && (
              <Typography variant="body2">
                Full monthly repayment (₱{loan.monthlyRepaymentAmount.toLocaleString()}) includes interest + principal portion.
              </Typography>
            )}
            {paymentType === 'full_payoff' && (
              <Typography variant="body2">
                Pays off the entire remaining balance plus current month's interest. Loan status becomes "Fully Paid".
              </Typography>
            )}
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={saving}>
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          disabled={saving || !amount}
          startIcon={saving && <CircularProgress size={20} />}
        >
          {saving ? 'Recording...' : 'Record Payment'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LoanPaymentDialog;
