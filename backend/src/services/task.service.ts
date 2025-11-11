import prisma from '../client.ts';
import { Prisma, Task } from '../generated/prisma/index.js';
import ApiError from '../utils/ApiError.ts';
import httpStatus from 'http-status';

/**
 * Create a task
 * @param {Object} taskData
 * @returns {Promise<Task>}
 */
const createTask = async (title: string, description: string | undefined, userId: number): Promise<Task> => {
    return prisma.task.create({
        data: {
            title,
            description,
            userId
        }
    });
};

/**
 * Query for tasks
 * @param {Object} filter - Prisma filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const queryTasks = async <Key extends keyof Task>(
    filter: object,
    options: {
        limit?: number;
        page?: number;
        sortBy?: string;
        sortType?: 'asc' | 'desc';
    },
    keys: Key[] = ['id', 'title', 'description', 'completed', 'createdAt', 'updatedAt', 'userId'] as Key[]
): Promise<{ tasks: Pick<Task, Key>[], total: number }> => {
    const page = options.page ?? 1;
    const limit = options.limit ?? 10;
    const sortBy = options.sortBy;
    const sortType = options.sortType ?? 'desc';
    
    const [tasks, total] = await Promise.all([
        prisma.task.findMany({
            where: filter,
            select: keys.reduce((obj, k) => ({ ...obj, [k]: true }), {}),
            skip: (page - 1) * limit,
            take: limit,
            orderBy: sortBy ? { [sortBy]: sortType } : { createdAt: 'desc' }
        }),
        prisma.task.count({ where: filter })
    ]);
    
    return { 
        tasks: tasks as Pick<Task, Key>[], 
        total 
    };
};

/**
 * Get task by id
 * @param {string} id
 * @param {number} userId - User ID to ensure task ownership
 * @param {Array<Key>} keys
 * @returns {Promise<Pick<Task, Key> | null>}
 */
const getTaskById = async <Key extends keyof Task>(
    id: string,
    userId: number,
    keys: Key[] = ['id', 'title', 'description', 'completed', 'createdAt', 'updatedAt'] as Key[]
): Promise<Pick<Task, Key> | null> => {
    return (await prisma.task.findFirst({
        where: { id, userId },
        select: keys.reduce((obj, k) => ({ ...obj, [k]: true }), {})
    })) as Promise<Pick<Task, Key> | null>;
};

/**
 * Get tasks by user ID
 * @param {number} userId
 * @param {Array<Key>} keys
 * @returns {Promise<Pick<Task, Key>[]>}
 */
const getTasksByUserId = async <Key extends keyof Task>(
    userId: number,
    keys: Key[] = ['id', 'title', 'description', 'completed', 'createdAt', 'updatedAt'] as Key[]
): Promise<Pick<Task, Key>[]> => {
    const tasks = await prisma.task.findMany({
        where: { userId },
        select: keys.reduce((obj, k) => ({ ...obj, [k]: true }), {}),
        orderBy: { createdAt: 'desc' }
    });
    return tasks as Pick<Task, Key>[];
};

/**
 * Update task by id
 * @param {string} taskId
 * @param {number} userId - User ID to ensure task ownership
 * @param {Object} updateBody
 * @returns {Promise<Task>}
 */
const updateTaskById = async <Key extends keyof Task>(
    taskId: string,
    userId: number,
    updateBody: Prisma.TaskUpdateInput,
    keys: Key[] = ['id', 'title', 'description', 'completed', 'createdAt', 'updatedAt'] as Key[]
): Promise<Pick<Task, Key> | null> => {
    const task = await getTaskById(taskId, userId, ['id']);
    if (!task) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Task not found');
    }
    
    const updatedTask = await prisma.task.update({
        where: { id: taskId },
        data: updateBody,
        select: keys.reduce((obj, k) => ({ ...obj, [k]: true }), {})
    });
    return updatedTask as Pick<Task, Key> | null;
};

/**
 * Delete task by id
 * @param {string} taskId
 * @param {number} userId - User ID to ensure task ownership
 * @returns {Promise<Task>}
 */
const deleteTaskById = async (taskId: string, userId: number): Promise<Task> => {
    const task = await getTaskById(taskId, userId);
    if (!task) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Task not found');
    }
    await prisma.task.delete({ where: { id: taskId } });
    return task as Task;
};

export default {
    createTask,
    queryTasks,
    getTaskById,
    getTasksByUserId,
    updateTaskById,
    deleteTaskById
};