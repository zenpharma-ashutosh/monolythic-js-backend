import { Router } from 'express';

const router = Router();

router.get('/distribution', (req, res) => {
  res.json([
    { id: 1, shipmentNumber: 'SHIP-2024-001', destination: 'City Hospital, Mumbai', carrier: 'BlueDart Logistics', dispatchDate: '2024-04-05', estimatedArrival: '2024-04-07', status: 'ACTIVE' },
    { id: 2, shipmentNumber: 'SHIP-2024-002', destination: 'Apollo Pharmacy, Delhi', carrier: 'DHL Express', dispatchDate: '2024-04-06', estimatedArrival: '2024-04-08', status: 'ACTIVE' },
    { id: 3, shipmentNumber: 'SHIP-2024-003', destination: 'Medplus, Bangalore', carrier: 'FedEx', dispatchDate: '2024-04-08', estimatedArrival: '2024-04-10', status: 'ACTIVE' },
  ]);
});

router.get('/reports', (req, res) => {
  res.json([
    { id: 1, reportName: 'Monthly Production Summary', reportType: 'Production', generatedBy: 'admin', parameters: 'April 2024', status: 'ACTIVE' },
    { id: 2, reportName: 'Inventory Stock Report', reportType: 'Inventory', generatedBy: 'admin', parameters: 'Q1 2024', status: 'ACTIVE' },
    { id: 3, reportName: 'QC Failure Analysis', reportType: 'Quality', generatedBy: 'pharmacist1', parameters: 'April 2024', status: 'ACTIVE' },
    { id: 4, reportName: 'Supplier Performance Report', reportType: 'Procurement', generatedBy: 'admin', parameters: 'FY 2024', status: 'ACTIVE' },
  ]);
});

export default router;