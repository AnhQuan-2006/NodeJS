
const Task = require('../models/Task');
const { ObjectId } = require('mongodb');

// Các giá trị hợp lệ
const priorities = ['low', 'medium', 'high'];

const statuses = [
    'pending',
    'in_progress',
    'completed'
];

// Kiểm tra ID MongoDB
function validId(id) {
    return /^[0-9a-fA-F]{24}$/.test(id);
}

// Kiểm tra dữ liệu công việc
function validateTask(data, isUpdate = false) {
    const errors = [];

    const allowedFields = [
        'title',
        'description',
        'deadline',
        'priority',
        'status'
    ];

    if (isUpdate && !allowedFields.some(field =>
        Object.prototype.hasOwnProperty.call(data, field)
    )) {
        errors.push('Phải cung cấp ít nhất một trường cần cập nhật');
    }

    if (!isUpdate || 'title' in data) {
        if (typeof data.title !== 'string' || !data.title.trim()) {
            errors.push('Tiêu đề không được để trống');
        }
    }

    if (!isUpdate || 'description' in data) {
        if (typeof data.description !== 'string' ||
            !data.description.trim()) {
            errors.push('Mô tả không được để trống');
        }
    }

    if (!isUpdate || 'deadline' in data) {
        if (
            typeof data.deadline !== 'string' ||
            !data.deadline.trim() ||
            Number.isNaN(Date.parse(data.deadline))
        ) {
            errors.push('Thời hạn không hợp lệ');
        }
    }

    if (!isUpdate || 'priority' in data) {
        if (!priorities.includes(data.priority)) {
            errors.push('Mức độ ưu tiên phải là low, medium hoặc high');
        }
    }

    if (!isUpdate || 'status' in data) {
        if (!statuses.includes(data.status)) {
            errors.push(
                'Trạng thái phải là pending, in_progress hoặc completed'
            );
        }
    }

    for (const field of Object.keys(data)) {
        if (!allowedFields.includes(field)) {
            errors.push(`Trường dữ liệu không hợp lệ: ${field}`);
        }
    }

    return errors;
}

// GET /api/tasks
// Lấy danh sách và lọc công việc
exports.getTasks = async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.status) {
            if (!statuses.includes(req.query.status)) {
                return res.status(400).json({
                    message: 'Trạng thái lọc không hợp lệ'
                });
            }

            filter.status = req.query.status;
        }

        if (req.query.priority) {
            if (!priorities.includes(req.query.priority)) {
                return res.status(400).json({
                    message: 'Mức độ ưu tiên không hợp lệ'
                });
            }

            filter.priority = req.query.priority;
        }

        const tasks = await Task.fetchAll(filter);

        res.status(200).json({
            message: 'Lấy danh sách công việc thành công',
            total: tasks.length,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};

// GET /api/tasks/:id
// Xem chi tiết công việc
exports.getTaskById = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'ID công việc không hợp lệ'
            });
        }

        const task = await Task.fetchById(id);

        if (!task) {
            return res.status(404).json({
                message: 'Không tìm thấy công việc'
            });
        }

        res.status(200).json({
            message: 'Lấy thông tin công việc thành công',
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// POST /api/tasks
// Thêm công việc
exports.createTask = async (req, res, next) => {
    try {
        const errors = validateTask(req.body);

        if (errors.length > 0) {
            return res.status(400).json({
                message: 'Dữ liệu không hợp lệ',
                errors
            });
        }

        const task = {
            title: req.body.title.trim(),
            description: req.body.description.trim(),
            deadline: new Date(req.body.deadline),
            priority: req.body.priority,
            status: req.body.status
        };

        const result = await Task.create(task);

        res.status(201).json({
            message: 'Thêm công việc thành công',
            data: {
                _id: result.insertedId,
                ...task
            }
        });

    } catch (error) {
        next(error);
    }
};

// PUT /api/tasks/:id
// Cập nhật công việc
exports.updateTask = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'ID công việc không hợp lệ'
            });
        }

        const errors = validateTask(req.body, true);

        if (errors.length > 0) {
            return res.status(400).json({
                message: 'Dữ liệu không hợp lệ',
                errors
            });
        }

        const oldTask = await Task.fetchById(id);

        if (!oldTask) {
            return res.status(404).json({
                message: 'Không tìm thấy công việc'
            });
        }

        const updateData = { ...req.body };

        if (updateData.title !== undefined) {
            updateData.title = updateData.title.trim();
        }

        if (updateData.description !== undefined) {
            updateData.description = updateData.description.trim();
        }

        if (updateData.deadline !== undefined) {
            updateData.deadline = new Date(updateData.deadline);
        }

        await Task.updateById(id, updateData);

        const updatedTask = await Task.fetchById(id);

        res.status(200).json({
            message: 'Cập nhật công việc thành công',
            data: updatedTask
        });

    } catch (error) {
        next(error);
    }
};

// DELETE /api/tasks/:id
// Xóa công việc
exports.deleteTask = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'ID công việc không hợp lệ'
            });
        }

        const task = await Task.fetchById(id);

        if (!task) {
            return res.status(404).json({
                message: 'Không tìm thấy công việc'
            });
        }

        await Task.deleteById(id);

        res.status(200).json({
            message: 'Xóa công việc thành công',
            data: task
        });

    } catch (error) {
        next(error);
    }
};
