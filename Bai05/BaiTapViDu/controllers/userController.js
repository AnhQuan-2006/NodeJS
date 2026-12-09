const User = require('../models/User');

// Hiển thị danh sách người dùng
exports.getUsers = async (req, res) => {
    try {
        const users = await User.fetchAll();
        res.render('user-list', { users });
    } catch (error) {
        res.status(500).send('Lỗi lấy danh sách người dùng');
    }
};

// Thêm người dùng
exports.postAddUser = async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).send('Vui lòng nhập đầy đủ thông tin');
        }

        const user = new User(name, email);
        await user.save();

        console.log('User created!');
        res.redirect('/users');
    } catch (error) {
        res.status(500).send('Lỗi thêm người dùng');
    }
};

// Xóa người dùng
exports.postDeleteUser = async (req, res) => {
    try {
        await User.deleteById(req.params.id);

        console.log('User deleted!');
        res.redirect('/users');
    } catch (error) {
        res.status(500).send('Lỗi xóa người dùng');
    }
};