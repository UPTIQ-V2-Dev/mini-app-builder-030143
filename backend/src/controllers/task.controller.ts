import { taskService } from '../services/index.ts';
import ApiError from '../utils/ApiError.ts';
import catchAsyncWithAuth from '../utils/catchAsyncWithAuth.ts';
import pick from '../utils/pick.ts';
import httpStatus from 'http-status';

const createTask = catchAsyncWithAuth(async (req, res) => {
    const { title, description } = req.body;
    const userId = req.user.id;
    const task = await taskService.createTask(title, description, userId);
    res.status(httpStatus.CREATED).send({ task });
});

const getTasks = catchAsyncWithAuth(async (req, res) => {
    const userId = req.user.id;
    const filter = pick(req.validatedQuery, ['completed']);
    // Add userId to filter to ensure user only sees their own tasks
    filter.userId = userId;
    
    const options = pick(req.validatedQuery, ['sortBy', 'limit', 'page']);
    const result = await taskService.queryTasks(filter, options);
    res.send({
        tasks: result.tasks,
        total: result.total
    });
});

const getTask = catchAsyncWithAuth(async (req, res) => {
    const userId = req.user.id;
    const task = await taskService.getTaskById(req.params.id, userId);
    if (!task) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Task not found');
    }
    res.send({ task });
});

const updateTask = catchAsyncWithAuth(async (req, res) => {
    const userId = req.user.id;
    const updateBody = pick(req.body, ['title', 'description', 'completed']);
    const task = await taskService.updateTaskById(req.params.id, userId, updateBody);
    res.send({ task });
});

const deleteTask = catchAsyncWithAuth(async (req, res) => {
    const userId = req.user.id;
    await taskService.deleteTaskById(req.params.id, userId);
    res.status(httpStatus.NO_CONTENT).send();
});

export default {
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask
};