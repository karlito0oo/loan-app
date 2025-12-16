import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  TextField,
  Typography,
  Alert,
  Chip,
  IconButton,
  Divider,
  Stack,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { ArrowBack as ArrowBackIcon, Save as SaveIcon, Add as AddIcon, Payment as PaymentIcon } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { Member, Loan } from '../../types';
import { memberService } from '../../services/memberService';
import { loanService } from '../../services/loanService';
import AddLoanDialog from '../../components/AddLoanDialog';
import LoanPaymentDialog from '../../components/LoanPaymentDialog';
import { DataGrid, GridColDef } from '@mui/x-data-grid';

const MemberDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [member, setMember] = useState<Member | null>(null);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [addLoanDialogOpen, setAddLoanDialogOpen] = useState(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    if (id && id !== 'new') {
      loadMember();
      loadLoans();
    } else {
      setLoading(false);
      setMember({
        id: '',
        name: '',
        email: '',
        phone: '',
        address: '',
        shares: 0,
        joinDate: new Date().toISOString().split('T')[0],
        status: 'active',
      });
    }
  }, [id]);

  const loadMember = async () => {
    try {
      setLoading(true);
      const data = await memberService.getById(id!);
      if (data) {
        setMember(data);
      } else {
        setError('Member not found');
      }
    } catch (error) {
      setError('Failed to load member');
    } finally {
      setLoading(false);
    }
  };

  const loadLoans = async () => {
    if (!id || id === 'new') return;
    try {
      const data = await loanService.getLoansByMember(id);
      setLoans(data);
    } catch (error) {
      console.error('Failed to load loans:', error);
    }
  };

  const handleSave = async () => {
    if (!member) return;

    setError('');
    setSuccess('');
    setSaving(true);

    try {
      if (id === 'new') {
        await memberService.create(member);
        setSuccess('Member created successfully');
      } else {
        await memberService.update(id!, member);
        setSuccess('Member updated successfully');
      }
      
      setTimeout(() => {
        navigate('/admin/members');
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save member');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field: keyof Member, value: any) => {
    if (member) {
      setMember({ ...member, [field]: value });
    }
  };

  const handleAddLoan = () => {
    setAddLoanDialogOpen(true);
  };

  const handleLoanSave = async (principalAmount: number, monthlyInterestRate: number) => {
    if (!id || !member) return;
    await loanService.addLoan(id, member.name, principalAmount, monthlyInterestRate);
    setAddLoanDialogOpen(false);
    await loadLoans();
    setSuccess('Loan added successfully');
  };

  const handleRecordPayment = (loan: Loan) => {
    setSelectedLoan(loan);
    setPaymentDialogOpen(true);
  };

  const handlePaymentSave = async (amount: number, paymentType: string, proofFile?: File) => {
    if (!selectedLoan) return;
    // In a real app, upload proofFile to server and get URL
    // For now, we'll just pass it through (mock doesn't use it)
    await loanService.recordLoanPayment(selectedLoan.id, amount, paymentType as any);
    setPaymentDialogOpen(false);
    setSelectedLoan(null);
    await loadLoans();
    setSuccess('Payment recorded successfully');
  };

  const loanColumns: GridColDef[] = [
    {
      field: 'principalAmount',
      headerName: 'Principal',
      width: 130,
      renderCell: (params) => `₱${params.value.toLocaleString()}`,
    },
    {
      field: 'remainingBalance',
      headerName: 'Balance',
      width: 130,
      renderCell: (params) => `₱${params.value.toLocaleString()}`,
    },
    {
      field: 'monthlyInterestRate',
      headerName: 'Rate',
      width: 100,
      renderCell: (params) => `${params.value}%`,
    },
    {
      field: 'monthlyInterestAmount',
      headerName: 'Monthly Interest',
      width: 130,
      renderCell: (params) => `₱${params.value.toLocaleString()}`,
    },
    {
      field: 'monthlyRepaymentAmount',
      headerName: 'Monthly Repayment',
      width: 150,
      renderCell: (params) => `₱${params.value.toLocaleString()}`,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value === 'active' ? 'Active' : 'Fully Paid'}
          color={params.value === 'active' ? 'success' : 'default'}
          size="small"
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      renderCell: (params) => (
        <Button
          size="small"
          variant="outlined"
          startIcon={<PaymentIcon />}
          onClick={() => handleRecordPayment(params.row)}
          disabled={params.row.status === 'fully_paid'}
        >
          Payment
        </Button>
      ),
    },
  ];

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!member) {
    return (
      <Box>
        <Alert severity="error">Member not found</Alert>
        <Button onClick={() => navigate('/admin/members')} sx={{ mt: 2 }}>
          Back to Members
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate('/admin/members')} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" sx={{ fontSize: { xs: '1.75rem', sm: '2rem' } }}>
          {id === 'new' ? 'Add New Member' : 'Member Details'}
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      <Card>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
              gap: 3,
            }}
          >
            <TextField
              fullWidth
              label="Full Name"
              value={member.name}
              onChange={(e) => handleChange('name', e.target.value)}
              required
            />

            <TextField
              fullWidth
              label="Email"
              type="email"
              value={member.email}
              onChange={(e) => handleChange('email', e.target.value)}
              required
            />

            <TextField
              fullWidth
              label="Phone"
              value={member.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              required
            />

            <TextField
              fullWidth
              label="Number of Shares"
              type="number"
              value={member.shares}
              onChange={(e) => handleChange('shares', parseInt(e.target.value) || 0)}
              required
              inputProps={{ min: 0 }}
            />

            <Box sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}>
              <TextField
                fullWidth
                label="Address"
                value={member.address}
                onChange={(e) => handleChange('address', e.target.value)}
                multiline
                rows={2}
                required
              />
            </Box>

            <TextField
              fullWidth
              label="Join Date"
              type="date"
              value={member.joinDate}
              onChange={(e) => handleChange('joinDate', e.target.value)}
              InputLabelProps={{ shrink: true }}
              required
            />

            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Status
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Chip
                  label="Active"
                  color={member.status === 'active' ? 'success' : 'default'}
                  onClick={() => handleChange('status', 'active')}
                  clickable
                />
                <Chip
                  label="Inactive"
                  color={member.status === 'inactive' ? 'error' : 'default'}
                  onClick={() => handleChange('status', 'inactive')}
                  clickable
                />
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, mt: 4, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              onClick={() => navigate('/admin/members')}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              startIcon={saving ? <CircularProgress size={20} /> : <SaveIcon />}
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save'}
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Loans Section - Only show for existing members */}
      {id && id !== 'new' && (
        <Card sx={{ mt: 3 }}>
          <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Loans
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddLoan}
                size={isMobile ? 'small' : 'medium'}
              >
                Add Loan
              </Button>
            </Box>

            {loans.length === 0 ? (
              <Alert severity="info">No loans for this member yet.</Alert>
            ) : isMobile ? (
              <Stack spacing={2}>
                {loans.map((loan) => (
                  <Card key={loan.id} variant="outlined">
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          Loan #{loan.id.slice(-6)}
                        </Typography>
                        <Chip
                          label={loan.status === 'active' ? 'Active' : 'Fully Paid'}
                          color={loan.status === 'active' ? 'success' : 'default'}
                          size="small"
                        />
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          Principal:
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          ₱{loan.principalAmount.toLocaleString()}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          Balance:
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
                          ₱{loan.remainingBalance.toLocaleString()}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          Rate:
                        </Typography>
                        <Typography variant="body2">{loan.monthlyInterestRate}%</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Monthly Repayment:
                        </Typography>
                        <Typography variant="body2">₱{loan.monthlyRepaymentAmount.toLocaleString()}</Typography>
                      </Box>
                      <Button
                        fullWidth
                        size="small"
                        variant="outlined"
                        startIcon={<PaymentIcon />}
                        onClick={() => handleRecordPayment(loan)}
                        disabled={loan.status === 'fully_paid'}
                      >
                        Record Payment
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            ) : (
              <Box sx={{ height: 400, width: '100%' }}>
                <DataGrid
                  rows={loans}
                  columns={loanColumns}
                  initialState={{
                    pagination: {
                      paginationModel: { pageSize: 5 },
                    },
                  }}
                  pageSizeOptions={[5, 10]}
                  disableRowSelectionOnClick
                />
              </Box>
            )}
          </CardContent>
        </Card>
      )}

      {/* Dialogs */}
      {member && (
        <AddLoanDialog
          open={addLoanDialogOpen}
          onClose={() => setAddLoanDialogOpen(false)}
          onSave={handleLoanSave}
          memberName={member.name}
        />
      )}

      {selectedLoan && (
        <LoanPaymentDialog
          open={paymentDialogOpen}
          onClose={() => {
            setPaymentDialogOpen(false);
            setSelectedLoan(null);
          }}
          onSave={handlePaymentSave}
          loan={selectedLoan}
        />
      )}
    </Box>
  );
};

export default MemberDetail;
