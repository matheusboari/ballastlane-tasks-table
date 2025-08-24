import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting tasks seed...');

  // Create example user
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      id: 'user123',
      email: 'user@example.com'
    }
  });

  console.log('✅ User created:', user.email);

  // Create example tasks
  const tasks = await Promise.all([
    prisma.task.create({
      data: {
        title: 'Implement tasks CRUD',
        description: 'Create complete API for task management',
        status: 'TODO',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        userId: user.id
      }
    }),
    prisma.task.create({
      data: {
        title: 'Design database schema',
        description: 'Design and implement database schema for tasks',
        status: 'IN_PROGRESS',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        userId: user.id
      }
    }),
    prisma.task.create({
      data: {
        title: 'Create React interface',
        description: 'Create React interface for task management',
        status: 'TODO',
        dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        userId: user.id
      }
    }),
    prisma.task.create({
      data: {
        title: 'Write tests',
        description: 'Write unit and integration tests for the application',
        status: 'TODO',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        userId: user.id
      }
    }),
    prisma.task.create({
      data: {
        title: 'Deploy application',
        description: 'Deploy the application to production environment',
        status: 'TODO',
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        userId: user.id
      }
    })
  ]);

  console.log(`✅ ${tasks.length} tasks created successfully!`);

  // Display created tasks
  console.log('\n📋 Created tasks:');
  tasks.forEach((task, index) => {
    console.log(`   ${index + 1}. ${task.title} - ${task.status}`);
  });

  // Get total count
  const totalTasks = await prisma.task.count();
  console.log(`   - Total tasks: ${totalTasks}`);

  console.log('\n🎉 Seed completed successfully!');
  console.log('\n🚀 Tasks backend ready for use!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
