import Joi from 'joi';

const createTask = {
    body: Joi.object().keys({
        title: Joi.string().required(),
        description: Joi.string().optional()
    })
};

const getTasks = {
    query: Joi.object().keys({
        completed: Joi.boolean(),
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer()
    })
};

const getTask = {
    params: Joi.object().keys({
        id: Joi.string().required()
    })
};

const updateTask = {
    params: Joi.object().keys({
        id: Joi.string().required()
    }),
    body: Joi.object()
        .keys({
            title: Joi.string(),
            description: Joi.string(),
            completed: Joi.boolean()
        })
        .min(1)
};

const deleteTask = {
    params: Joi.object().keys({
        id: Joi.string().required()
    })
};

export default {
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask
};