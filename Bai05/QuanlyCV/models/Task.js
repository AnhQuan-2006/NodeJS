
const { ObjectId } = require('mongodb');
const { getDB } = require('./dbConnection');

class Task {

    // Lấy collection tasks
    static collection() {
        return getDB().collection('tasks');
    }

    // Lấy tất cả công việc
    static fetchAll(filter = {}) {
        return this.collection()
            .find(filter)
            .sort({ deadline: 1 })
            .toArray();
    }

    // Lấy công việc theo ID
    static fetchById(id) {
        return this.collection().findOne({
            _id: new ObjectId(id)
        });
    }

    // Thêm công việc
    static create(task) {
        return this.collection().insertOne(task);
    }

    // Cập nhật công việc
    static updateById(id, task) {
        return this.collection().updateOne(
            { _id: new ObjectId(id) },
            { $set: task }
        );
    }

    // Xóa công việc
    static deleteById(id) {
        return this.collection().deleteOne({
            _id: new ObjectId(id)
        });
    }
}

module.exports = Task;
