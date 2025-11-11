import { PrismaClient, Role } from '../generated/prisma/index.js';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seeding...');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 12);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            name: 'Admin',
            password: adminPassword,
            role: Role.ADMIN,
            isEmailVerified: true
        }
    });

    console.log('✅ Created admin user:', admin.email);

    // Create sample tasks for admin user
    const task1 = await prisma.task.upsert({
        where: { id: 'sample-task-1' },
        update: {},
        create: {
            id: 'sample-task-1',
            title: 'Complete project documentation',
            description: 'Write comprehensive documentation for the new task management feature',
            completed: false,
            userId: admin.id
        }
    });

    const task2 = await prisma.task.upsert({
        where: { id: 'sample-task-2' },
        update: {},
        create: {
            id: 'sample-task-2',
            title: 'Review pull requests',
            description: 'Review and merge pending pull requests from team members',
            completed: true,
            userId: admin.id
        }
    });

    console.log('✅ Created sample tasks:', task1.title, ',', task2.title);
}

main()
    .catch(e => {
        console.error('❌ Error during seeding:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
