import React, { useEffect, useState } from 'react';
import { 
  Grid, Card, CardContent, Typography, Box, CircularProgress, useTheme 
} from '@mui/material';
import { 
  Inventory as InventoryIcon, 
  ShoppingCart as OrderIcon, 
  AttachMoney as RevenueIcon,
  Warning as AlertIcon
} from '@mui/icons-material';
import { Line, Doughnut } from 'react-chartjs-2';
import api from '../api/axios';

const KPICard = ({ title, value, icon, color }) => (
  <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', p: 2 }}>
    <Box sx={{ p: 2, borderRadius: 2, bgcolor: `${color}1A`, color: color, mr: 2 }}>
      {icon}
    </Box>
    <Box>
      <Typography variant="body2" color="textSecondary" fontWeight="bold">
        {title}
      </Typography>
      <Typography variant="h5" fontWeight="bold">
        {value}
      </Typography>
    </Box>
  </Card>
);

const Dashboard = () => {
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();

  useEffect(() => {
    const fetchKpis = async () => {
      try {
        const response = await api.get('/dashboard/kpis');
        setKpis(response.data);
      } catch (error) {
        console.error("Failed to fetch KPIs", error);
      } finally {
        setLoading(false);
      }
    };
    fetchKpis();
  }, []);

  if (loading) {
    return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;
  }

  const lineChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Orders',
        data: [12, 19, 15, 25, 22, 30, 28],
        borderColor: theme.palette.primary.main,
        backgroundColor: theme.palette.primary.main + '33',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  const doughnutData = {
    labels: ['Pending', 'Fulfilled'],
    datasets: [
      {
        data: [kpis?.pendingOrders || 0, kpis?.fulfilledOrders || 0],
        backgroundColor: [theme.palette.secondary.main, theme.palette.primary.main],
        borderWidth: 0,
      }
    ]
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Operations Overview
      </Typography>
      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard 
            title="Total Revenue" 
            value={`$${kpis?.revenue?.toLocaleString() || 0}`} 
            icon={<RevenueIcon fontSize="large" />} 
            color={theme.palette.secondary.main}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard 
            title="Total Orders" 
            value={kpis?.totalOrders || 0} 
            icon={<OrderIcon fontSize="large" />} 
            color={theme.palette.primary.main}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard 
            title="Total Products" 
            value={kpis?.totalProducts || 0} 
            icon={<InventoryIcon fontSize="large" />} 
            color="#FF9800"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard 
            title="Low Stock Alerts" 
            value={kpis?.lowStockItems || 0} 
            icon={<AlertIcon fontSize="large" />} 
            color="#F44336"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">Orders Trend</Typography>
            <Box sx={{ height: 300 }}>
              <Line 
                data={lineChartData} 
                options={{ maintainAspectRatio: false, responsive: true }} 
              />
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">Order Status</Typography>
            <Box sx={{ height: 300, display: 'flex', justifyContent: 'center' }}>
              <Doughnut 
                data={doughnutData} 
                options={{ maintainAspectRatio: false, responsive: true }} 
              />
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
