const express=require('express');
const router=express.Router();
const adminController=require('../Controllers/admin');

router.post('/adminlogin',adminController.adminlogin);
router.get('/api/tarrif-rules',adminController.tarrifrules);
router.put('/api/tariff-rules/:id',adminController.tarrifrulesupdate);
router.get('/admin/plazas',adminController.plazas);
router.get('/admin/transactions', adminController.transactions);
router.get('/admin/dailyrevenue', adminController.dailyrevenue);
router.get('/api/export/csv', adminController.exportCSV);
router.get('/api/export/excel', adminController.exportExcel);
router.get('/api/export/pdf', adminController.exportPDF);

module.exports=router;