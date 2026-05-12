const User = require('../model/User');
const bcrypt = require('bcryptjs');

exports.getRegister = (req, res) => {
    res.render('register', { title: 'Register' });
};

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const profileImage = req.file ? `/uploads/${req.file.filename}` : null;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            req.flash('error', 'Email already exists');
            return res.redirect('/register');
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({
            name,
            email,
            password: hashedPassword,
            role: 'user',
            profileImage
        });

        await user.save();
        req.flash('success', 'Registration successful. Please login.');
        res.redirect('/login');
    } catch (error) {
        req.flash('error', error.message);
        res.redirect('/register');
    }
};

exports.getLogin = (req, res) => {
    res.render('login', { title: 'Login' });
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, isDeleted: false });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            req.flash('error', 'Invalid email or password');
            return res.redirect('/login');
        }

        req.session.user = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            profileImage: user.profileImage
        };

        req.flash('success', `Welcome back, ${user.name}!`);
        res.redirect('/dashboard');
    } catch (error) {
        req.flash('error', error.message);
        res.redirect('/login');
    }
};

exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect('/login');
};
