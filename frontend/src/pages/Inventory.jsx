import React, { useEffect, useState } from 'react';
import { 
  Box, Typography, Card, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Button, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  Chip, CircularProgress
} from '@mui/material';
import { Add as AddIcon, Remove as RemoveIcon } from '@mui/icons-material';
import api from '../api/axios';

const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [actionType, setActionType] = useState(''); // 'IN' or 'OUT'
  const [quantity, setQuantity] = useState('');
  const [remarks, setRemarks] = useState('');

  const fetchInventory = async () => {
    try {
      const response = await api.get('/inventory');
      setInventory(response.data);
    } catch (error) {
      console.error("Failed to fetch inventory", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleOpen = (id, type) => {
    setCurrentId(id);
    setActionType(type);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentId(null);
    setQuantity('');
    setRemarks('');
  };

  const handleSubmit = async () => {
    try {
      const endpoint = actionType === 'IN' ? 'stock-in' : 'stock-out';
      await api.post(`/inventory/${endpoint}/${currentId}`, {
        quantity: parseInt(quantity),
        remarks
      });
      fetchInventory();
      handleClose();
    } catch (error) {
      console.error("Failed to update stock", error);
    }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={3}>Inventory Management</Typography>

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>SKU Code</b></TableCell>
                <TableCell><b>Product Name</b></TableCell>
                <TableCell><b>Location</b></TableCell>
                <TableCell><b>Available Stock</b></TableCell>
                <TableCell><b>Status</b></TableCell>
                <TableCell align="right"><b>Actions</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={6} align="center"><CircularProgress /></TableCell></TableRow>
              ) : inventory.map((item) => {
                const isLow = item.quantity <= item.product.reorderLevel;
                return (
                  <TableRow key={item.id}>
                    <TableCell>{item.product.skuCode}</TableCell>
                    <TableCell>{item.product.name}</TableCell>
                    <TableCell>{item.location}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>
                      <Chip 
                        label={isLow ? 'Low Stock' : 'In Stock'} 
                        color={isLow ? 'error' : 'success'} 
                        size="small" 
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Button size="small" variant="outlined" color="primary" sx={{ mr: 1 }} onClick={() => handleOpen(item.product.id, 'IN')}>
                        In
                      </Button>
                      <Button size="small" variant="outlined" color="secondary" onClick={() => handleOpen(item.product.id, 'OUT')}>
                        Out
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Stock {actionType === 'IN' ? 'In' : 'Out'}</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField 
              fullWidth label="Quantity" type="number" 
              value={quantity} onChange={(e) => setQuantity(e.target.value)} 
            />
            <TextField 
              fullWidth label="Remarks" 
              value={remarks} onChange={(e) => setRemarks(e.target.value)} 
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>Confirm</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Inventory;
