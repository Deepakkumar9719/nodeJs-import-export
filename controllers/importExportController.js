const User = require('../models/userModel');
const multer = require('multer');
const XLSX = require('xlsx');
const fs = require('fs');

// Multer setup
const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function(req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage });

module.exports = {

    uploadFile: upload.single('file'), // middleware for route

    showImportForm: (req, res) => {
        res.render('importExport/import');
    },

    importData: async (req, res) => {
        try {
            const file = req.file;
            if(!file) return res.send('No file uploaded');

            const workbook = XLSX.readFile(file.path);
            const sheetName = workbook.SheetNames[0];
            const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

            // Insert into DB
            for(const row of data){
                await User.create({
                    name: row.name,
                    email: row.email,
                    phone: row.phone
                });
            }

            fs.unlinkSync(file.path); // remove uploaded file
            res.send('Data Imported Successfully!');
        } catch(err) {
            res.status(500).send(err.message);
        }
    },

    exportData: async (req, res) => {
        try {
            const users = await User.getAll();
            const worksheet = XLSX.utils.json_to_sheet(users);
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, "Users");

            const exportFile = 'uploads/users_export.xlsx';
            XLSX.writeFile(workbook, exportFile);

            res.download(exportFile, 'users_export.xlsx', (err) => {
                if(err) throw err;
                fs.unlinkSync(exportFile); // optional remove after download
            });

        } catch(err) {
            res.status(500).send(err.message);
        }
    }
};
