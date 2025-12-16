import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  IconButton,
  Typography,
  useMediaQuery,
  useTheme,
  Stack,
  TextField,
  InputAdornment,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import {
  Payment as PaymentIcon,
  Visibility as ViewIcon,
  Search as SearchIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { Loan } from '../../types';
import { loanService } from '../../services/loanService';
import LoanPaymentDialog from '../../components/LoanPaymentDialog';

const AdminLoans: React.FC = () => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [filteredLoans, setFilteredLoans] = useState<Loan[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();

  useEffect(() => {
    loadLoans();
  }, []);

  useEffect(() => {
    // Filter loans based on search query
    if (searchQuery.trim() === '') {
      setFilteredLoans(loans);
    } else {
      const filtered = loans.filter((loan) =>
        loan.memberName.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredLoans(filtered);
    }
  }, [searchQuery, loans]);

  const loadLoans = async () => {
    try {
      setLoading(true);
      const data = await loanService.getAll();
      setLoans(data);
      setFilteredLoans(data);
    } catch (error) {
      console.error('Failed to load loans:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentClick = (loan: Loan) => {
    setSelectedLoan(loan);
    setPaymentDialogOpen(true);
  };

  const handleRecordPayment = async (amount: number, paymentType: any, proofFile?: File) => {
    if (!selectedLoan) return;

    try {
      // In a real app, upload proofFile to server and get URL
      // For now, we'll just pass it through (mock doesn't use it)
      await loanService.recordLoanPayment(selectedLoan.id, amount, paymentType);
      await loadLoans(); // Refresh the list
    } catch (error) {
      console.error('Failed to record payment:', error);
      throw error;
    }
  };

  const columns: GridColDef[] = [
    {
      field: 'memberName',
      headerName: 'Member',
      flex: 1,
      minWidth: 150,
    },
    {
      field: 'principalAmount',
      headerName: 'Principal',
      width: 120,
      renderCell: (params) => `₱${params.value.toLocaleString()}`,
    },
    {
      field: 'remainingBalance',
      headerName: 'Balance',
      width: 120,
      renderCell: (params) => `₱${params.value.toLocaleString()}`,
    },
    {
      field: 'monthlyInterestRate',
      headerName: 'Rate',
      width: 80,
      renderCell: (params) => `${params.value}%`,
    },
    {
      field: 'monthlyInterestAmount',
      headerName: 'Monthly Interest',
      width: 140,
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
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <Box>
          {params.row.status === 'active' && (
            <IconButton
              size="small"
              color="primary"
              onClick={() => handlePaymentClick(params.row)}
              title="Record Payment"
            >
              <PaymentIcon />
            </IconButton>
          )}
          <IconButton
            size="small"
            color="primary"
            onClick={() => navigate(`/admin/members/${params.row.memberId}`)}
            title="View Member"
          >
            <ViewIcon />
          </IconButton>
        </Box>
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

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontSize: { xs: '1.75rem', sm: '2rem' } }}>
        All Loans
      </Typography>

      {/* Search Bar */}
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search by member name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ maxWidth: { xs: '100%', md: 400 } }}
        />
      </Box>

      {isMobile ? (
        <Stack spacing={2}>
          {filteredLoans.map((loan) => (
            <Card key={loan.id} elevation={2}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {loan.memberName}
                  </Typography>
                  <Chip
                    label={loan.status === 'active' ? 'Active' : 'Fully Paid'}
                    color={loan.status === 'active' ? 'success' : 'default'}
                    size="small"
                  />
                </Box>

                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Principal:
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      ₱{loan.principalAmount.toLocaleString()}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Remaining Balance:
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600, color: 'primary.main' }}>
                      ₱{loan.remainingBalance.toLocaleString()}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Interest Rate:
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {loan.monthlyInterestRate}%
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Monthly Interest:
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      ₱{loan.monthlyInterestAmount.toLocaleString()}
                    </Typography>
                  </Box>
                </Stack>

                <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                  {loan.status === 'active' && (
                    <Button
                      size="small"
                      variant="contained"
                      startIcon={<PaymentIcon />}
                      onClick={() => handlePaymentClick(loan)}
                      fullWidth
                    >
                      Record Payment
                    </Button>
                  )}
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<ViewIcon />}
                    onClick={() => navigate(`/admin/members/${loan.memberId}`)}
                    fullWidth
                  >
                    View Member
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Stack>
      ) : (
        <Box sx={{ height: 600, width: '100%' }}>
          <DataGrid
            rows={filteredLoans}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: { pageSize: 10 },
              },
            }}
            pageSizeOptions={[5, 10, 25]}
            disableRowSelectionOnClick
          />
        </Box>
      )}

      <LoanPaymentDialog
        open={paymentDialogOpen}
        onClose={() => setPaymentDialogOpen(false)}
        onSave={handleRecordPayment}
        loan={selectedLoan}
      />
    </Box>
  );
};

export default AdminLoans;
