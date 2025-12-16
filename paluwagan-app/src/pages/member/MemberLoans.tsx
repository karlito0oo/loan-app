import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Typography,
  useMediaQuery,
  useTheme,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useAuth } from '../../contexts/AuthContext';
import { Loan, LoanPayment } from '../../types';
import { loanService } from '../../services/loanService';

const MemberLoans: React.FC = () => {
  const { user } = useAuth();
  const [loans, setLoans] = useState<Loan[]>([]);
  const [paymentHistory, setPaymentHistory] = useState<{ [loanId: string]: LoanPayment[] }>({});
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    if (user) {
      loadLoansAndHistory();
    }
  }, [user]);

  const loadLoansAndHistory = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const loansData = await loanService.getLoansByMember(user.id);
      setLoans(loansData);

      // Load payment history for each loan
      const historyPromises = loansData.map(loan =>
        loanService.getLoanPaymentHistory(loan.id)
      );
      const histories = await Promise.all(historyPromises);
      
      const historyMap: { [loanId: string]: LoanPayment[] } = {};
      loansData.forEach((loan, index) => {
        historyMap[loan.id] = histories[index];
      });
      setPaymentHistory(historyMap);
    } catch (error) {
      console.error('Failed to load loans:', error);
    } finally {
      setLoading(false);
    }
  };

  const paymentColumns: GridColDef[] = [
    {
      field: 'date',
      headerName: 'Date',
      width: 120,
      renderCell: (params) => new Date(params.value).toLocaleDateString(),
    },
    {
      field: 'paymentType',
      headerName: 'Type',
      width: 150,
      renderCell: (params) => {
        const labels: { [key: string]: string } = {
          interest_only: 'Interest Only',
          partial: 'Partial',
          full_monthly: 'Full Monthly',
          full_payoff: 'Full Payoff',
        };
        return labels[params.value] || params.value;
      },
    },
    {
      field: 'amount',
      headerName: 'Amount',
      width: 120,
      renderCell: (params) => `₱${params.value.toLocaleString()}`,
    },
    {
      field: 'principalPaid',
      headerName: 'Principal',
      width: 120,
      renderCell: (params) => `₱${params.value.toLocaleString()}`,
    },
    {
      field: 'interestPaid',
      headerName: 'Interest',
      width: 120,
      renderCell: (params) => `₱${params.value.toLocaleString()}`,
    },
    {
      field: 'balanceAfter',
      headerName: 'Balance After',
      width: 130,
      renderCell: (params) => `₱${params.value.toLocaleString()}`,
    },
  ];

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (loans.length === 0) {
    return (
      <Box>
        <Typography variant="h4" gutterBottom sx={{ mb: 3, fontSize: { xs: '1.75rem', sm: '2rem' } }}>
          My Loans
        </Typography>
        <Card>
          <CardContent>
            <Typography variant="body1" color="text.secondary">
              You don't have any loans yet.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontSize: { xs: '1.75rem', sm: '2rem' } }}>
        My Loans
      </Typography>

      <Stack spacing={3}>
        {loans.map((loan) => (
          <Card key={loan.id} elevation={2}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Loan #{loan.id.slice(-6)}
                </Typography>
                <Chip
                  label={loan.status === 'active' ? 'Active' : 'Fully Paid'}
                  color={loan.status === 'active' ? 'success' : 'default'}
                  size="small"
                />
              </Box>

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                  gap: 2,
                  mb: 2,
                }}
              >
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Principal Amount
                  </Typography>
                  <Typography variant="h6">
                    ₱{loan.principalAmount.toLocaleString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Remaining Balance
                  </Typography>
                  <Typography variant="h6" color="primary">
                    ₱{loan.remainingBalance.toLocaleString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Interest Rate
                  </Typography>
                  <Typography variant="body1">
                    {loan.monthlyInterestRate}% per month
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Monthly Interest
                  </Typography>
                  <Typography variant="body1">
                    ₱{loan.monthlyInterestAmount.toLocaleString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Monthly Repayment
                  </Typography>
                  <Typography variant="body1">
                    ₱{loan.monthlyRepaymentAmount.toLocaleString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Started On
                  </Typography>
                  <Typography variant="body1">
                    {new Date(loan.createdAt).toLocaleDateString()}
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Accordion>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Payment History ({paymentHistory[loan.id]?.length || 0} payments)
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  {(!paymentHistory[loan.id] || paymentHistory[loan.id].length === 0) ? (
                    <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
                      No payments made yet for this loan.
                    </Typography>
                  ) : isMobile ? (
                    <Stack spacing={1}>
                      {paymentHistory[loan.id]?.map((payment) => (
                        <Card key={payment.id} variant="outlined">
                          <CardContent sx={{ py: 1.5 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {new Date(payment.date).toLocaleDateString()}
                              </Typography>
                              <Chip
                                label={payment.paymentType.replace('_', ' ')}
                                size="small"
                              />
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                              <Typography variant="body2" color="text.secondary">
                                Amount:
                              </Typography>
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                ₱{payment.amount.toLocaleString()}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                              <Typography variant="body2" color="text.secondary">
                                Principal:
                              </Typography>
                              <Typography variant="body2">
                                ₱{payment.principalPaid.toLocaleString()}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                              <Typography variant="body2" color="text.secondary">
                                Interest:
                              </Typography>
                              <Typography variant="body2">
                                ₱{payment.interestPaid.toLocaleString()}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                              <Typography variant="body2" color="text.secondary">
                                Balance After:
                              </Typography>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                ₱{payment.balanceAfter.toLocaleString()}
                              </Typography>
                            </Box>
                          </CardContent>
                        </Card>
                      ))}
                    </Stack>
                  ) : (
                    <Box sx={{ height: 400, width: '100%' }}>
                      <DataGrid
                        rows={paymentHistory[loan.id] || []}
                        columns={paymentColumns}
                        initialState={{
                          pagination: {
                            paginationModel: { pageSize: 5 },
                          },
                        }}
                        pageSizeOptions={[5, 10]}
                        disableRowSelectionOnClick
                        localeText={{
                          noRowsLabel: 'No payments made yet for this loan',
                        }}
                      />
                    </Box>
                  )}
                </AccordionDetails>
              </Accordion>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
};

export default MemberLoans;
