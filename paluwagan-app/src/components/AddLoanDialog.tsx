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
} from '@mui/material';
import { calculateMonthlyInterest, calculateMonthlyRepayment } from '../utils/loanCalculations';

interface AddLoanDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (principalAmount: number, monthlyInterestRate: number) => Promise<void>;
  memberName: string;
}

const AddLoanDialog: React.FC<AddLoanDialogProps> = ({
  open,
  onClose,
  onSave,
  memberName,
}) => {
  const [principalAmount, setPrincipalAmount] = useState('');
  const [monthlyInterestRate, setMonthlyInterestRate] = useState('');
  const [loanTermMonths, setLoanTermMonths] = useState('12');
  const [monthlyInterest, setMonthlyInterest] = useState(0);
  const [monthlyRepayment, setMonthlyRepayment] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const principal = parseFloat(principalAmount) || 0;
    const rate = parseFloat(monthlyInterestRate) || 0;
    const term = parseInt(loanTermMonths) || 12;

    if (principal > 0 && rate > 0) {
      const interest = calculateMonthlyInterest(principal, rate);
      const repayment = calculateMonthlyRepayment(principal, rate, term);
      setMonthlyInterest(interest);
      setMonthlyRepayment(repayment);
    } else {
      setMonthlyInterest(0);
      setMonthlyRepayment(0);
    }
  }, [principalAmount, monthlyInterestRate, loanTermMonths]);

  const handleSave = async () => {
    const principal = parseFloat(principalAmount);
    const rate = parseFloat(monthlyInterestRate);

    if (isNaN(principal) || principal <= 0) {
      setError('Please enter a valid principal amount');
      return;
    }

    if (isNaN(rate) || rate <= 0 || rate > 100) {
      setError('Please enter a valid interest rate (0-100%)');
      return;
    }

    try {
      setSaving(true);
      setError('');
      await onSave(principal, rate);
      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add loan');
    } finally {
      setSaving(false);
    }
  };

  const handleClose = () => {
    setPrincipalAmount('');
    setMonthlyInterestRate('');
    setLoanTermMonths('12');
    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add Loan for {memberName}</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            fullWidth
            label="Principal Amount (₱)"
            type="number"
            value={principalAmount}
            onChange={(e) => setPrincipalAmount(e.target.value)}
            inputProps={{ min: 0, step: 1000 }}
            required
          />

          <TextField
            fullWidth
            label="Monthly Interest Rate (%)"
            type="number"
            value={monthlyInterestRate}
            onChange={(e) => setMonthlyInterestRate(e.target.value)}
            inputProps={{ min: 0, max: 100, step: 0.1 }}
            required
            helperText="Enter as percentage (e.g., 2.5 for 2.5%)"
          />

          <TextField
            fullWidth
            label="Loan Term (Months)"
            type="number"
            value={loanTermMonths}
            onChange={(e) => setLoanTermMonths(e.target.value)}
            inputProps={{ min: 1, max: 60, step: 1 }}
            helperText="Used to calculate monthly repayment amount"
          />

          <Box
            sx={{
              p: 2,
              bgcolor: 'primary.light',
              borderRadius: 1,
              color: 'primary.contrastText',
            }}
          >
            <Typography variant="body2" gutterBottom>
              Auto-Calculated Values:
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
              <Typography variant="body2">Monthly Interest:</Typography>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                ₱{monthlyInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
              <Typography variant="body2">Monthly Repayment:</Typography>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                ₱{monthlyRepayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </Typography>
            </Box>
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
          disabled={saving || !principalAmount || !monthlyInterestRate}
          startIcon={saving && <CircularProgress size={20} />}
        >
          {saving ? 'Adding...' : 'Add Loan'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddLoanDialog;
