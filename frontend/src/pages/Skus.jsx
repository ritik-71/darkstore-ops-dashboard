import React, { useEffect, useState } from 'react';
import { 
  Box, Typography, Card, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Button, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  Grid, CircularProgress
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon, Add as AddIcon } from '@mui/icons-material';
import api from '../api/axios';

const Skus = () => {
  const [skus, setSkus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    skuCode: '', name: '', costPrice: '', sellingPrice: '', reorderLevel: ''
  });

  const fetchSkus = async () => {
    try {
      const response = await api.get('/products');
      setSkus(response.data);
    } catch (error) {
      console.error("Failed to fetch SKUs", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkus();
  }, []);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setFormData({ skuCode: '', name: '', costPrice: '', sellingPrice: '', reorderLevel: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await api.post('/products', {
        ...formData,
        category: null, // Hardcoded for simplicity in UI, ideally a dropdown
        supplier: null
      });
      fetchSkus();
      handleClose();
    } catch (error) {
      console.error("Failed to create SKU", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await api.delete(`/products/${id}`);
        fetchSkus();
      } catch (error) {
        console.error("Failed to delete", error);
      }
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">SKU Management</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpen}>
          Add SKU
        </Button>
      </Box>

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>SKU Code</b></TableCell>
                <TableCell><b>Product Name</b></TableCell>
                <TableCell><b>Cost Price</b></TableCell>
                <TableCell><b>Selling Price</b></TableCell>
                <TableCell><b>Reorder Level</b></TableCell>
                <TableCell align="right"><b>Actions</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={6} align="center"><CircularProgress /></TableCell></TableRow>
              ) : skus.map((sku) => (
                <TableRow key={sku.id}>
                  <TableCell>{sku.skuCode}</TableCell>
                  <TableCell>{sku.name}</TableCell>
                  <TableCell>${sku.costPrice}</TableCell>
                  <TableCell>${sku.sellingPrice}</TableCell>
                  <TableCell>{sku.reorderLevel}</TableCell>
                  <TableCell align="right">
                    <IconButton color="primary"><EditIcon /></IconButton>
                    <IconButton color="error" onClick={() => handleDelete(sku.id)}><DeleteIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Add New SKU</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="SKU Code" name="skuCode" value={formData.skuCode} onChange={handleChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Product Name" name="name" value={formData.name} onChange={handleChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Cost Price" type="number" name="costPrice" value={formData.costPrice} onChange={handleChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Selling Price" type="number" name="sellingPrice" value={formData.sellingPrice} onChange={handleChange} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Reorder Level" type="number" name="reorderLevel" value={formData.reorderLevel} onChange={handleChange} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Skus;
