import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Paper,
  Divider,
} from '@mui/material';
import { Save as SaveIcon } from '@mui/icons-material';
import { shareValueService } from '../../services/shareValueService';
import { useAuth } from '../../contexts/AuthContext';

const ShareValueSettings: React.FC = () => {
  const [currentValue, setCurrentValue] = useState(0);
  const [newValue, setNewValue] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    loadCurrentValue();
  }, []);

  const loadCurrentValue = async () => {
    try {
      setLoading(true);
      const value = await shareValueService.getCurrentValue();
      setCurrentValue(value);
      setNewValue(value.toString());
    } catch (error) {
      setError('Failed to load share value');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    const valueNum = parseFloat(newValue);
    if (isNaN(valueNum) || valueNum <= 0) {
      setError('Please enter a valid positive number');
      return;
    }

    if (valueNum === currentValue) {
      setError('New value must be different from current value');
      return;
    }

    setError('');
    setSuccess('');
    setSaving(true);

    try {
      await shareValueService.update(valueNum, user?.name || 'Admin');
      setSuccess('Share value updated successfully');
      setCurrentValue(valueNum);
      
      setTimeout(() => {
        setSuccess('');
      }, 3000);
    } catch (err) {
      setError('Failed to update share value');
    } finally {
      setSaving(false);
    }
  };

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
        Share Value Settings
      </Typography>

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
          <Paper sx={{ p: 3, mb: 3, bgcolor: 'primary.light', color: 'primary.contrastText' }}>
            <Typography variant="h6" gutterBottom>
              Current Share Value
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 700 }}>
              ₱{currentValue.toLocaleString()}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
              per share
            </Typography>
          </Paper>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" gutterBottom>
            Update Share Value
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Enter a new value for each share. This will affect all future contribution calculations.
          </Typography>

          <Box sx={{ maxWidth: 400 }}>
            <TextField
              fullWidth
              label="New Share Value (₱)"
              type="number"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              inputProps={{ min: 0, step: 100 }}
              sx={{ mb: 3 }}
            />

            <Button
              variant="contained"
              size="large"
              startIcon={saving ? <CircularProgress size={20} /> : <SaveIcon />}
              onClick={handleSave}
              disabled={saving}
              fullWidth
            >
              {saving ? 'Updating...' : 'Update Share Value'}
            </Button>
          </Box>

          <Alert severity="info" sx={{ mt: 3 }}>
            <Typography variant="body2">
              <strong>Note:</strong> Changing the share value will only affect new contributions.
              Existing contributions will retain their original values.
            </Typography>
          </Alert>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ShareValueSettings;
