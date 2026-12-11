class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    // Thêm người dùng
    save() {
        return global.db.collection('users').insertOne(this);
    }

    // Lấy danh sách người dùng
    static fetchAll() {
        return global.db.collection('users').find().toArray();
    }

    // Xóa người dùng
    static deleteById(userId) {
        const { ObjectId } = require('mongodb');

        return global.db.collection('users').deleteOne({
            _id: new ObjectId(userId)
        });
    }
}

module.exports = User;