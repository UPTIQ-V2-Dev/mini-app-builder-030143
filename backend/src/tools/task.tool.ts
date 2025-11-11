import { taskService } from '../services/index.ts';
import { MCPTool } from '../types/mcp.ts';
import pick from '../utils/pick.ts';
import { z } from 'zod';

const taskSchema = z.object({
    id: z.string(),
    title: z.string(),
    description: z.string().nullable(),
    completed: z.boolean(),
    createdAt: z.string(),
    updatedAt: z.string(),
    userId: z.number()
});

const taskResponseSchema = z.object({
    id: z.string(),
    title: z.string(),
    description: z.string().nullable(),
    completed: z.boolean(),
    createdAt: z.string(),
    updatedAt: z.string()
});

const createTaskTool: MCPTool = {
    id: 'task_create',
    name: 'Create Task',
    description: 'Create a new task for the authenticated user',
    inputSchema: z.object({
        title: z.string().min(1, 'Title is required'),
        description: z.string().optional(),
        userId: z.number().int().positive('User ID must be provided')
    }),
    outputSchema: taskResponseSchema,
    fn: async (inputs: { title: string; description?: string; userId: number }) => {
        const task = await taskService.createTask(inputs.title, inputs.description, inputs.userId);
        return {
            id: task.id,
            title: task.title,
            description: task.description,
            completed: task.completed,
            createdAt: task.createdAt.toISOString(),
            updatedAt: task.updatedAt.toISOString()
        };
    }
};

const getTasksTool: MCPTool = {
    id: 'task_get_all',
    name: 'Get All Tasks',
    description: 'Get all tasks for a specific user with optional filters and pagination',
    inputSchema: z.object({
        userId: z.number().int().positive('User ID must be provided'),
        completed: z.boolean().optional(),
        sortBy: z.string().optional(),
        limit: z.number().int().optional(),
        page: z.number().int().optional()
    }),
    outputSchema: z.object({
        tasks: z.array(taskResponseSchema),
        total: z.number()
    }),
    fn: async (inputs: { userId: number; completed?: boolean; sortBy?: string; limit?: number; page?: number }) => {
        const filter = pick(inputs, ['completed']);
        filter.userId = inputs.userId;
        const options = pick(inputs, ['sortBy', 'limit', 'page']);
        const result = await taskService.queryTasks(filter, options);
        return {
            tasks: result.tasks.map(task => ({
                id: task.id,
                title: task.title,
                description: task.description,
                completed: task.completed,
                createdAt: task.createdAt.toISOString(),
                updatedAt: task.updatedAt.toISOString()
            })),
            total: result.total
        };
    }
};

const getTaskTool: MCPTool = {
    id: 'task_get_by_id',
    name: 'Get Task By ID',
    description: 'Get a single task by its ID for a specific user',
    inputSchema: z.object({
        id: z.string().min(1, 'Task ID is required'),
        userId: z.number().int().positive('User ID must be provided')
    }),
    outputSchema: taskResponseSchema,
    fn: async (inputs: { id: string; userId: number }) => {
        const task = await taskService.getTaskById(inputs.id, inputs.userId);
        if (!task) {
            throw new Error('Task not found');
        }
        return {
            id: task.id,
            title: task.title,
            description: task.description,
            completed: task.completed,
            createdAt: task.createdAt.toISOString(),
            updatedAt: task.updatedAt.toISOString()
        };
    }
};

const updateTaskTool: MCPTool = {
    id: 'task_update',
    name: 'Update Task',
    description: 'Update task information by ID for a specific user',
    inputSchema: z.object({
        id: z.string().min(1, 'Task ID is required'),
        userId: z.number().int().positive('User ID must be provided'),
        title: z.string().optional(),
        description: z.string().optional(),
        completed: z.boolean().optional()
    }),
    outputSchema: taskResponseSchema,
    fn: async (inputs: { id: string; userId: number; title?: string; description?: string; completed?: boolean }) => {
        const updateBody = pick(inputs, ['title', 'description', 'completed']);
        const task = await taskService.updateTaskById(inputs.id, inputs.userId, updateBody);
        if (!task) {
            throw new Error('Task not found');
        }
        return {
            id: task.id,
            title: task.title,
            description: task.description,
            completed: task.completed,
            createdAt: task.createdAt.toISOString(),
            updatedAt: task.updatedAt.toISOString()
        };
    }
};

const deleteTaskTool: MCPTool = {
    id: 'task_delete',
    name: 'Delete Task',
    description: 'Delete a task by its ID for a specific user',
    inputSchema: z.object({
        id: z.string().min(1, 'Task ID is required'),
        userId: z.number().int().positive('User ID must be provided')
    }),
    outputSchema: z.object({
        success: z.boolean()
    }),
    fn: async (inputs: { id: string; userId: number }) => {
        await taskService.deleteTaskById(inputs.id, inputs.userId);
        return { success: true };
    }
};

export const taskTools: MCPTool[] = [createTaskTool, getTasksTool, getTaskTool, updateTaskTool, deleteTaskTool];