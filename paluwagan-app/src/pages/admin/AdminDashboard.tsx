import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Paper,
  Stack,
} from '@mui/material';
import {
  People as PeopleIcon,
  Share as ShareIcon,
  AttachMoney as MoneyIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import { DashboardStats } from '../../types';
import { memberService } from '../../services/memberService';
import { contributionService } from '../../services/contributionService';
import { shareValueService } from '../../services/shareValueService';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => (
  <Card
    elevation={2}
    sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
    }}
  >
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Box
          sx={{
            backgroundColor: `${color}15`,
            color: color,
            borderRadius: 2,
            p: 1.5,
            display: 'flex',
            mr: 2,
          }}
        >
          {icon}
        </Box>
        <Typography variant="h6" color="text.secondary" sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
          {title}
        </Typography>
      </Box>
      <Typography variant="h4" sx={{ fontWeight: 600, fontSize: { xs: '1.5rem', sm: '2rem' } }}>
        {value}
      </Typography>
    </CardContent>
  </Card>
);

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [members, contributions, shareValue] = await Promise.all([
        memberService.getAll(),
        contributionService.getAll(),
        shareValueService.getCurrentValue(),
      ]);

      const currentMonth = new Date().toLocaleString('en-US', { month: 'long' });
      const currentYear = new Date().getFullYear();
      const currentMonthContributions = contributions.filter(
        c => c.month === currentMonth && c.year === currentYear
      );

      const activeMembers = members.filter(m => m.status === 'active').length;
      const totalShares = members.reduce((sum, m) => sum + m.shares, 0);
      const paidContributions = currentMonthContributions.filter(c => c.status === 'paid').length;
      const unpaidContributions = currentMonthContributions.filter(c => c.status === 'unpaid').length;
      const monthlyTotal = currentMonthContributions.reduce((sum, c) => sum + c.totalAmount, 0);

      setStats({
        totalMembers: members.length,
        activeMembers,
        totalShares,
        currentShareValue: shareValue,
        monthlyContributionsTotal: monthlyTotal,
        paidContributions,
        unpaidContributions,
      });
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!stats) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography color="error">Failed to load dashboard data</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontSize: { xs: '1.75rem', sm: '2rem' } }}>
        Admin Dashboard
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
          gap: { xs: 2, sm: 3 },
        }}
      >
        <StatCard
          title="Total Members"
          value={stats.totalMembers}
          icon={<PeopleIcon />}
          color="#1976d2"
        />
        <StatCard
          title="Active Members"
          value={stats.activeMembers}
          icon={<TrendingUpIcon />}
          color="#2e7d32"
        />
        <StatCard
          title="Total Shares"
          value={stats.totalShares}
          icon={<ShareIcon />}
          color="#9c27b0"
        />
        <StatCard
          title="Share Value"
          value={`₱${stats.currentShareValue.toLocaleString()}`}
          icon={<MoneyIcon />}
          color="#ed6c02"
        />
      </Box>

      <Paper sx={{ p: { xs: 2, sm: 3 }, mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Current Month Summary
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: 2,
            mt: 1,
          }}
        >
          <Box>
            <Typography variant="body2" color="text.secondary">
              Total Expected
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              ₱{stats.monthlyContributionsTotal.toLocaleString()}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">
              Paid Contributions
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 600, color: 'success.main' }}>
              {stats.paidContributions}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">
              Unpaid Contributions
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 600, color: 'error.main' }}>
              {stats.unpaidContributions}
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default AdminDashboard;
