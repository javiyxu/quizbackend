//SQL
const connection = require('../config/db');

//Get all users
exports.getAllUsers = (req, res) => {
    connection.query('SELECT * FROM userdata', (err, rows, fields) => {
        if (err) throw err;
        res.json(rows);
    });
};

//Search a user by ID
exports.getUsersById = (req, res) => {
    const id = req.params.id;
    connection.query('SELECT * FROM userdata WHERE id=? OR email=?', [id, id], (err, rows, fields) => {
        if (err) throw err;
        if (rows.length > 0)
            res.json(rows);
        else
            res.status(404).json({ message: 'User not found' });
    });
};

//Create a new user
exports.createUser = (req, res) => {
    const { fname, lname, email, gender, ip_address } = req.body;
    connection.query('INSERT INTO userdata (first_name, last_name, email, gender, ip_address) VALUES (?,?,?,?,?)', 
    [fname, lname, email, gender, ip_address], (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: err.sqlMessage });
        }
        res.json({ message: 'User created successfully', userId: results.insertId });
    });
};

//Update a user
exports.updateUser = (req, res) => {
    const id = req.params.id; // FIX: get id from URL params
    const { fname, lname, email, gender, ip_address } = req.body; // FIX: removed id from body
    connection.query('UPDATE userdata SET first_name=?, last_name=?, email=?, gender=?, ip_address=? WHERE id=?', [fname, lname, email, gender, ip_address, id], (err, results) => {
        if (err) throw err;
        if (results.affectedRows > 0)
            res.json({ message: 'User updated successfully' });
        else
            res.status(404).json({ message: 'User not found' });
    });
};

//Delete a user
exports.deleteUser = (req, res) => {
    const id = req.params.id; // FIX: get id from URL params instead of body
    connection.query('DELETE FROM userdata WHERE id=?', [id], (err, results) => {
        if (err) throw err;
        if (results.affectedRows > 0)
            res.json({ message: 'User deleted successfully' });
        else
            res.status(404).json({ message: 'User not found' });
    });
};