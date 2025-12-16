import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  MenuItem,
  Select,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import {
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import { Contribution } from '../../types';
import { contributionService } from '../../services/contributionService';

const ContributionsList: React.FC = () => {
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [filteredContributions, setFilteredContributions] = useState<Contribution[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState('December');
  const [selectedYear, setSelectedYear] = useState(2025);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedContribution, setSelectedContribution] = useState<Contribution | null>(null);
  const [paidAmount, setPaidAmount] = useState('');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  useEffect(() => {
    loadContributions();
  }, []);

  useEffect(() => {
    filterContributions();
  }, [selectedMonth, selectedYear, contributions]);

  const loadContributions = async () => {
    try {
      setLoading(true);
      const data = await contributionService.getAll();
      setContributions(data);
    } catch (error) {
      console.error('Failed to load contributions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterContributions = () => {
    const filtered = contributions.filter(
      c => c.month === selectedMonth && c.year === selectedYear
    );
    setFilteredContributions(filtered);
  };

  const handleUpdateStatus = async (id: string, status: 'paid' | 'unpaid') => {
    try {
      const updatedContribution = await contributionService.updateStatus(
        id,
        status,
        status === 'paid' ? filteredContributions.find(c => c.id === id)?.totalAmount : undefined,
        status === 'paid' ? new Date().toISOString().split('T')[0] : undefined
      );

      setContributions(contributions.map(c => c.id === id ? updatedContribution : c));
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const handleOpenEditDialog = (contribution: Contribution) => {
    setSelectedContribution(contribution);
    setPaidAmount(contribution.paidAmount?.toString() || '');
    setEditDialogOpen(true);
  };

  const handleSavePartialPayment = async () => {
    if (!selectedContribution) return;

    const amount = parseFloat(paidAmount);
    if (isNaN(amount) || amount <= 0) return;

    try {
      const status = amount >= selectedContribution.totalAmount ? 'paid' : 'partial';
      const updatedContribution = await contributionService.updateStatus(
        selectedContribution.id,
        status,
        amount,
        new Date().toISOString().split('T')[0]
      );

      setContributions(contributions.map(c => 
        c.id === selectedContribution.id ? updatedContribution : c
      ));
      setEditDialogOpen(false);
    } catch (error) {
      console.error('Failed to update payment:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'success';
      case 'partial':
        return 'warning';
      case 'unpaid':
        return 'error';
      default:
        return 'default';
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
      field: 'shares',
      headerName: 'Shares',
      width: 100,
      align: 'center',
      headerAlign: 'center',
    },
    {
      field: 'totalAmount',
      headerName: 'Amount',
      width: 120,
      renderCell: (params) => `₱${params.value.toLocaleString()}`,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getStatusColor(params.value)}
          size="small"
        />
      ),
    },
    {
      field: 'paidDate',
      headerName: 'Paid Date',
      width: 130,
      renderCell: (params) => params.value || '-',
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <Box>
          {params.row.status !== 'paid' && (
            <>
              <IconButton
                size="small"
                color="success"
                onClick={() => handleUpdateStatus(params.row.id, 'paid')}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                size="small"
                color="primary"
                onClick={() => handleOpenEditDialog(params.row)}
              >
                <EditIcon />
              </IconButton>
            </>
          )}
          {params.row.status === 'paid' && (
            <IconButton
              size="small"
              color="error"
              onClick={() => handleUpdateStatus(params.row.id, 'unpaid')}
            >
              <CancelIcon />
            </IconButton>
          )}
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
        Monthly Contributions
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <Select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          sx={{ minWidth: 150 }}
        >
          {months.map((month) => (
            <MenuItem key={month} value={month}>
              {month}
            </MenuItem>
          ))}
        </Select>

        <Select
          value={selectedYear}
          onChange={(e) => setSelectedYear(Number(e.target.value))}
          sx={{ minWidth: 120 }}
        >
          <MenuItem value={2024}>2024</MenuItem>
          <MenuItem value={2025}>2025</MenuItem>
          <MenuItem value={2026}>2026</MenuItem>
        </Select>
      </Box>

      {isMobile ? (
        <Stack spacing={2}>
          {filteredContributions.map((contribution) => (
            <Card key={contribution.id} elevation={2}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {contribution.memberName}
                  </Typography>
                  <Chip
                    label={contribution.status}
                    color={getStatusColor(contribution.status)}
                    size="small"
                  />
                </Box>

                <Stack spacing={1}>
                  <Typography variant="body2" color="text.secondary">
                    Shares: {contribution.shares}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Amount: ₱{contribution.totalAmount.toLocaleString()}
                  </Typography>
                  {contribution.paidDate && (
                    <Typography variant="body2" color="text.secondary">
                      Paid: {contribution.paidDate}
                    </Typography>
                  )}
                </Stack>

                <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                  {contribution.status !== 'paid' && (
                    <>
                      <Button
                        size="small"
                        variant="contained"
                        color="success"
                        startIcon={<CheckIcon />}
                        onClick={() => handleUpdateStatus(contribution.id, 'paid')}
                        fullWidth
                      >
                        Mark Paid
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<EditIcon />}
                        onClick={() => handleOpenEditDialog(contribution)}
                        fullWidth
                      >
                        Partial
                      </Button>
                    </>
                  )}
                  {contribution.status === 'paid' && (
                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      startIcon={<CancelIcon />}
                      onClick={() => handleUpdateStatus(contribution.id, 'unpaid')}
                      fullWidth
                    >
                      Mark Unpaid
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Stack>
      ) : (
        <Box sx={{ height: 600, width: '100%' }}>
          <DataGrid
            rows={filteredContributions}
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

      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Partial Payment</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Typography variant="body2" gutterBottom>
              Total Amount: ₱{selectedContribution?.totalAmount.toLocaleString()}
            </Typography>
            <TextField
              fullWidth
              label="Paid Amount (₱)"
              type="number"
              value={paidAmount}
              onChange={(e) => setPaidAmount(e.target.value)}
              inputProps={{ min: 0, step: 100 }}
              sx={{ mt: 2 }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSavePartialPayment} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ContributionsList;
