const db = require('../config/db');

class User {

    // Get all users
    static async getAll() {
        const [rows] = await db.query('SELECT * FROM users');
        return rows;
    }

    // Create user
    static async create(data) {
        const sql = 'INSERT INTO users (name, email, phone) VALUES (?, ?, ?)';
        const [result] = await db.query(sql, [data.name, data.email, data.phone]);
        return result;
    }

}

module.exports = User;
