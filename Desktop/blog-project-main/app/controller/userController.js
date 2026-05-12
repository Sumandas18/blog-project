const User = require('../model/User');

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({ isDeleted: false });
        res.render('admin/users', { title: 'Manage Users', users });
    } catch (error) {
        req.flash('error', error.message);
        res.redirect('/dashboard');
    }
};

exports.deleteUser = async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, { isDeleted: true });
        req.flash('success', 'User deleted successfully');
        res.redirect('/users');
    } catch (error) {
        req.flash('error', error.message);
        res.redirect('/users');
    }
};

// API equivalents
exports.apiGetAllUsers = async (req, res) => {
    try {
        const users = await User.find({ isDeleted: false });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.apiDeleteUser = async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
