import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useAuth } from '../../contexts/AuthContext';
import { Contribution } from '../../types';
import { contributionService } from '../../services/contributionService';

const MemberContributions: React.FC = () => {
  const { user } = useAuth();
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    if (user) {
      loadContributions();
    }
  }, [user]);

  const loadContributions = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await contributionService.getByMemberId(user.id);
      // Sort by year and month (newest first)
      const sorted = data.sort((a, b) => {
        if (a.year !== b.year) return b.year - a.year;
        const months = [
          'January', 'February', 'March', 'April', 'May', 'June',
          'July', 'August', 'September', 'October', 'November', 'December'
        ];
        return months.indexOf(b.month) - months.indexOf(a.month);
      });
      setContributions(sorted);
    } catch (error) {
      console.error('Failed to load contributions:', error);
    } finally {
      setLoading(false);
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
      field: 'period',
      headerName: 'Period',
      flex: 1,
      minWidth: 150,
      valueGetter: (value, row) => `${row.month} ${row.year}`,
    },
    {
      field: 'shares',
      headerName: 'Shares',
      width: 100,
      align: 'center',
      headerAlign: 'center',
    },
    {
      field: 'shareValue',
      headerName: 'Share Value',
      width: 120,
      renderCell: (params) => `₱${params.value.toLocaleString()}`,
    },
    {
      field: 'totalAmount',
      headerName: 'Total Amount',
      width: 130,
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
      renderCell: (params) => params.value ? new Date(params.value).toLocaleDateString() : '-',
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
        Contribution History
      </Typography>

      {isMobile ? (
        <Stack spacing={2}>
          {contributions.map((contribution) => (
            <Card key={contribution.id} elevation={2}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {contribution.month} {contribution.year}
                  </Typography>
                  <Chip
                    label={contribution.status}
                    color={getStatusColor(contribution.status)}
                    size="small"
                  />
                </Box>

                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Shares:
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {contribution.shares}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Share Value:
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      ₱{contribution.shareValue.toLocaleString()}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Total Amount:
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600, color: 'primary.main' }}>
                      ₱{contribution.totalAmount.toLocaleString()}
                    </Typography>
                  </Box>
                  {contribution.paidDate && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" color="text.secondary">
                        Paid On:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {new Date(contribution.paidDate).toLocaleDateString()}
                      </Typography>
                    </Box>
                  )}
                  {contribution.status === 'partial' && contribution.paidAmount && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" color="text.secondary">
                        Paid Amount:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        ₱{contribution.paidAmount.toLocaleString()}
                      </Typography>
                    </Box>
                  )}
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      ) : (
        <Box sx={{ height: 600, width: '100%' }}>
          <DataGrid
            rows={contributions}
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
    </Box>
  );
};

export default MemberContributions;
