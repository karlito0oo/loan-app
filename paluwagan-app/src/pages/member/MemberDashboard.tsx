import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Typography,
  Paper,
  Chip,
} from '@mui/material';
import {
  Share as ShareIcon,
  AttachMoney as MoneyIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { memberService } from '../../services/memberService';
import { contributionService } from '../../services/contributionService';
import { shareValueService } from '../../services/shareValueService';
import { Member, Contribution } from '../../types';

const MemberDashboard: React.FC = () => {
  const { user } = useAuth();
  const [member, setMember] = useState<Member | null>(null);
  const [shareValue, setShareValue] = useState(0);
  const [currentContribution, setCurrentContribution] = useState<Contribution | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const [memberData, shareValueData, contributions] = await Promise.all([
        memberService.getById(user.id),
        shareValueService.getCurrentValue(),
        contributionService.getByMemberId(user.id),
      ]);

      if (memberData) {
        setMember(memberData);
      }
      setShareValue(shareValueData);

      // Get current month contribution
      const currentMonth = new Date().toLocaleString('en-US', { month: 'long' });
      const currentYear = new Date().getFullYear();
      const current = contributions.find(
        c => c.month === currentMonth && c.year === currentYear
      );
      setCurrentContribution(current || null);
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

  if (!member) {
    return (
      <Box>
        <Typography color="error">Failed to load member data</Typography>
      </Box>
    );
  }

  const monthlyContribution = member.shares * shareValue;

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontSize: { xs: '1.75rem', sm: '2rem' } }}>
        Welcome, {user?.name}
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
          gap: { xs: 2, sm: 3 },
        }}
      >
        <Card elevation={2}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box
                sx={{
                  backgroundColor: '#9c27b015',
                  color: '#9c27b0',
                  borderRadius: 2,
                  p: 1.5,
                  display: 'flex',
                  mr: 2,
                }}
              >
                <ShareIcon />
              </Box>
              <Typography variant="h6" color="text.secondary">
                Your Shares
              </Typography>
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 600 }}>
              {member.shares}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Member since {new Date(member.joinDate).toLocaleDateString()}
            </Typography>
          </CardContent>
        </Card>

        <Card elevation={2}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box
                sx={{
                  backgroundColor: '#ed6c0215',
                  color: '#ed6c02',
                  borderRadius: 2,
                  p: 1.5,
                  display: 'flex',
                  mr: 2,
                }}
              >
                <MoneyIcon />
              </Box>
              <Typography variant="h6" color="text.secondary">
                Share Value
              </Typography>
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 600 }}>
              ₱{shareValue.toLocaleString()}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              per share
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Paper sx={{ p: { xs: 2, sm: 3 }, mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Monthly Contribution
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Typography variant="h4" sx={{ fontWeight: 600, color: 'primary.main' }}>
            ₱{monthlyContribution.toLocaleString()}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {member.shares} shares × ₱{shareValue.toLocaleString()}
          </Typography>
        </Box>
      </Paper>

      <Paper sx={{ p: { xs: 2, sm: 3 }, mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Current Month Status
        </Typography>
        {currentContribution ? (
          <Box sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Typography variant="body1">
                {currentContribution.month} {currentContribution.year}
              </Typography>
              <Chip
                icon={
                  currentContribution.status === 'paid' ? (
                    <CheckIcon />
                  ) : (
                    <CancelIcon />
                  )
                }
                label={currentContribution.status.toUpperCase()}
                color={
                  currentContribution.status === 'paid'
                    ? 'success'
                    : currentContribution.status === 'partial'
                    ? 'warning'
                    : 'error'
                }
              />
            </Box>
            {currentContribution.paidDate && (
              <Typography variant="body2" color="text.secondary">
                Paid on: {new Date(currentContribution.paidDate).toLocaleDateString()}
              </Typography>
            )}
            {currentContribution.status === 'partial' && currentContribution.paidAmount && (
              <Typography variant="body2" color="text.secondary">
                Paid: ₱{currentContribution.paidAmount.toLocaleString()} / ₱
                {currentContribution.totalAmount.toLocaleString()}
              </Typography>
            )}
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            No contribution record for this month
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default MemberDashboard;
