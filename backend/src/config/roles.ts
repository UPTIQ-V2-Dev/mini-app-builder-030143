import { Role } from '../generated/prisma/index.js';

const allRoles = {
    [Role.USER]: ['getTasks', 'manageTasks'],
    [Role.ADMIN]: ['getUsers', 'manageUsers', 'getTasks', 'manageTasks']
};

export const roles = Object.keys(allRoles);
export const roleRights = new Map(Object.entries(allRoles));
