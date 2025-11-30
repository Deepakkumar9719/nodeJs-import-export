const express = require('express');
const router = express.Router();
const ImportExportController = require('../controllers/importExportController');

// Import
router.get('/import', ImportExportController.showImportForm);
router.post('/import', ImportExportController.uploadFile, ImportExportController.importData);

// Export
router.get('/export', ImportExportController.exportData);

module.exports = router;
