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
} from '@mui/material';
import { ArrowBack as ArrowBackIcon, Save as SaveIcon } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { Member } from '../../types';
import { memberService } from '../../services/memberService';

const MemberDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (id && id !== 'new') {
      loadMember();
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
    </Box>
  );
};

export default MemberDetail;
