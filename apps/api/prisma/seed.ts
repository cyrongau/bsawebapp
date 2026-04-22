import { PrismaClient, Role, TuitionType, LessonType, EnrollmentStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { config } from 'dotenv';

config();

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // 1. Cleanup existing data
  await prisma.performanceReport.deleteMany();
  await prisma.certificate.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.module.deleteMany();
  await prisma.course.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('Password123!', 10);

  // 2. Create Users
  console.log('   Creating users...');
  
  const admin = await prisma.user.create({
    data: {
      email: 'admin@bestacademy.so',
      firstName: 'System',
      lastName: 'Administrator',
      passwordHash,
      role: Role.ADMIN,
      institutionalId: 'ADM-001',
      isAcademyStudent: false,
    },
  });

  const instructor1 = await prisma.user.create({
    data: {
      email: 'j.smith@bestacademy.so',
      firstName: 'James',
      lastName: 'Smith',
      passwordHash,
      role: Role.FACULTY,
      institutionalId: 'FAC-001',
    },
  });

  const instructor2 = await prisma.user.create({
    data: {
      email: 's.chen@bestacademy.so',
      firstName: 'Sarah',
      lastName: 'Chen',
      passwordHash,
      role: Role.FACULTY,
      institutionalId: 'FAC-002',
    },
  });

  const studentAcademy = await prisma.user.create({
    data: {
      email: 'student.internal@example.com',
      firstName: 'Ahmed',
      lastName: 'Ali',
      passwordHash,
      role: Role.STUDENT,
      institutionalId: 'STU-2026-001',
      isAcademyStudent: true,
    },
  });

  const studentExternal = await prisma.user.create({
    data: {
      email: 'student.external@example.com',
      firstName: 'Mariam',
      lastName: 'Osman',
      passwordHash,
      role: Role.STUDENT,
      isAcademyStudent: false,
    },
  });
  
  const studentLeyla = await prisma.user.create({
    data: {
      email: 'student.leyla@example.com',
      firstName: 'Leyla',
      lastName: 'Ali',
      passwordHash,
      role: Role.STUDENT,
      institutionalId: 'STU-2026-002',
      isAcademyStudent: true,
    },
  });

  const parent = await prisma.user.create({
    data: {
      email: 'parent.ali@example.com',
      firstName: 'Mohammed',
      lastName: 'Ali',
      passwordHash,
      role: Role.PARENT,
    },
  });

  // 3. Create Courses
  console.log('   Creating courses...');

  const coursesData = [
    {
      title: 'Advanced A-Level Mathematics',
      description: 'Master higher-level calculus, trigonometry, and statistics for engineering and physics pursuits.',
      category: 'science',
      thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd482205e?auto=format&fit=crop&q=80&w=800',
      tuitionType: TuitionType.ACADEMY_ONLY_FREE,
      price: 150,
      instructorId: instructor1.id,
    },
    {
      title: 'Theoretical Physics & Quantum Mechanics',
      description: 'Explore the fundamental particles and forces that govern our universe.',
      category: 'science',
      thumbnailUrl: 'https://images.unsplash.com/photo-1532094349884-543bb117a56b?auto=format&fit=crop&q=80&w=800',
      tuitionType: TuitionType.PAID,
      price: 200,
      instructorId: instructor1.id,
    },
    {
      title: 'Global Economic Policy',
      description: 'Understanding macroeconomic trends and the impact of policy on emerging markets.',
      category: 'business',
      thumbnailUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
      tuitionType: TuitionType.PAID,
      price: 120,
      instructorId: instructor2.id,
    },
    {
      title: 'Digital Marketing & Social Economy',
      description: 'Strategies for the modern digital era, focusing on brand growth and audience analytics.',
      category: 'business',
      thumbnailUrl: 'https://images.unsplash.com/photo-1454165833d67-133998216701?auto=format&fit=crop&q=80&w=800',
      tuitionType: TuitionType.FREE,
      price: 0,
      instructorId: instructor2.id,
    },
    {
      title: 'Renaissance Literature & Philosophy',
      description: 'Analysis of the great thinkers and writers that shaped the modern Western canon.',
      category: 'humanities',
      thumbnailUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=800',
      tuitionType: TuitionType.ACADEMY_ONLY_FREE,
      price: 90,
      instructorId: instructor2.id,
    },
    {
      title: 'Bio-Organic Chemistry Foundations',
      description: 'Intensive study of chemical processes within and relating to living organisms.',
      category: 'science',
      thumbnailUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800',
      tuitionType: TuitionType.PAID,
      price: 180,
      instructorId: instructor1.id,
    },
  ];

  for (const cData of coursesData) {
    const course = await prisma.course.create({
      data: {
        ...cData,
        isPublished: true,
        modules: {
          create: [
            {
              title: 'Module 1: Foundations',
              description: 'Introduction and initial concepts.',
              orderIndex: 0,
              lessons: {
                create: [
                  {
                    title: 'Lesson 1.1: Core Concepts',
                    content: 'In this lesson, we will explore the underlying theory...',
                    type: LessonType.DOCUMENT,
                    duration: '20m',
                    orderIndex: 0,
                  },
                  {
                    title: 'Lesson 1.2: Video Lecture',
                    type: LessonType.VIDEO,
                    videoUrl: 'https://example.com/video.mp4',
                    duration: '45m',
                    orderIndex: 1,
                  },
                  {
                    title: 'Lesson 1.3: Live Discussion',
                    type: LessonType.LIVE_SESSION,
                    content: 'Participate in our weekly live session with the instructor.',
                    duration: '60m',
                    orderIndex: 2,
                  },
                ],
              },
            },
            {
              title: 'Module 2: Advanced Application',
              description: 'Practical exercises and deeper dives.',
              orderIndex: 1,
              lessons: {
                create: [
                  {
                    title: 'Practicum: Audio Guide',
                    type: LessonType.AUDIO,
                    audioUrl: 'https://example.com/audio.mp3',
                    duration: '15m',
                    orderIndex: 0,
                  },
                  {
                    title: 'Final Quiz',
                    type: LessonType.QUIZ,
                    content: 'Test your knowledge of the first two modules.',
                    duration: '30m',
                    orderIndex: 1,
                  },
                  {
                    title: 'Module Report PDF',
                    type: LessonType.DOCUMENT,
                    pdfUrl: 'https://example.com/notes.pdf',
                    duration: '5m',
                    orderIndex: 2,
                  },
                ],
              },
            },
          ],
        },
      },
    });
    console.log(`   - Created Course: ${course.title}`);
  }

  // 4. Create Mock Performance Report for internal student
  console.log('   Creating performance metrics...');
  await prisma.performanceReport.create({
    data: {
      userId: studentAcademy.id,
      gpa: 3.85,
      attendance: 94.2,
      credits: 42,
      period: 'Term 1 2026',
    },
  });

  // 5. Enroll students into some courses
  const mathCourse = await prisma.course.findFirst({ where: { title: { contains: 'Mathematics' } } });
  if (mathCourse) {
    await prisma.enrollment.create({
      data: {
        userId: studentAcademy.id,
        courseId: mathCourse.id,
        progress: 45,
        status: EnrollmentStatus.ACTIVE,
      },
    });
  }

  // 6. Create Guardian Links
  console.log('   Linking parents and students...');
  await prisma.guardianStudent.createMany({
    data: [
      { guardianId: parent.id, studentId: studentAcademy.id },
      { guardianId: parent.id, studentId: studentLeyla.id },
    ],
  });

  console.log('✅ Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
