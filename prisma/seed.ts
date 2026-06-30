import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Clearing database tables...');
  await prisma.workoutExercise.deleteMany({});
  await prisma.workoutPlan.deleteMany({});
  await prisma.exercise.deleteMany({});
  await prisma.gymLocation.deleteMany({});
  await prisma.plan.deleteMany({});
  
  console.log('Seeding subscription plans...');
  const plans = [
    {
      name: 'Silver Membership',
      slug: 'silver',
      price: 999.0,
      duration: 1,
      tier: 'SILVER',
      description: 'Perfect for beginners who want to work out at their home branch.',
      features: JSON.stringify([
        'Access to home gym branch',
        'Standard cardio & strength equipment',
        'Locker room & shower access',
        'Mobile app workout logger'
      ]),
      popular: false,
      active: true,
    },
    {
      name: 'Gold Membership',
      slug: 'gold',
      price: 1999.0,
      duration: 1,
      tier: 'GOLD',
      description: 'Our most popular tier. Access any branch across India anytime.',
      features: JSON.stringify([
        'All-India gym access (any branch)',
        'Unlimited group fitness classes (Yoga, Zumba, Aerobics)',
        'Cardio, strength & CrossFit zones',
        'Premium locker room & steam bath access',
        '1 Personal trainer consultation per month'
      ]),
      popular: true,
      active: true,
    },
    {
      name: 'Platinum Membership',
      slug: 'platinum',
      price: 3499.0,
      duration: 1,
      tier: 'PLATINUM',
      description: 'Ultimate luxury and guidance. Includes personal coaching and premium perks.',
      features: JSON.stringify([
        'All-India gym access (any branch)',
        'All Group & CrossFit classes',
        '4 Personal Trainer sessions per month',
        'Customized nutrition & diet plans',
        'Access to premium Cafe & Lounge',
        'Complimentary gym merchandise (T-shirt/shaker)'
      ]),
      popular: false,
      active: true,
    }
  ];

  for (const plan of plans) {
    await prisma.plan.create({ data: plan });
  }
  console.log(`Seeded ${plans.length} subscription plans.`);

  console.log('Seeding exercises...');
  const exercisesData = [
    // Chest
    {
      name: 'Flat Barbell Bench Press',
      slug: 'flat-barbell-bench-press',
      muscleGroup: 'Chest',
      equipment: 'Barbell',
      difficulty: 'INTERMEDIATE',
      instructions: '1. Lie flat on the bench. Grip the barbell slightly wider than shoulder width. 2. Unrack the bar and lower it slowly to your mid-chest. 3. Press the bar back up explosively by driving your feet into the floor and keeping your elbows tucked. 4. Lock out at the top and repeat.',
      tips: JSON.stringify(['Keep your feet flat on the floor', 'Do not bounce the bar off your chest', 'Retract your scapula (shoulder blades)']),
      videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3ps',
      imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Incline Dumbbell Press',
      slug: 'incline-dumbbell-press',
      muscleGroup: 'Chest',
      equipment: 'Dumbbell',
      difficulty: 'INTERMEDIATE',
      instructions: '1. Set an incline bench to 30-45 degrees. 2. Sit with dumbbells resting on your thighs, then kick them up to shoulder level as you lie back. 3. Press the dumbbells up over your chest. 4. Lower them slowly to the sides of your chest, feeling a stretch in your upper pecs. 5. Press them back up.',
      tips: JSON.stringify(['Control the descent', 'Keep the wrists stacked over the elbows', 'Avoid clashing the dumbbells at the top']),
      videoUrl: 'https://www.youtube.com/watch?v=8iP5R1q8-I4',
      imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Cable Crossover',
      slug: 'cable-crossover',
      muscleGroup: 'Chest',
      equipment: 'Cable',
      difficulty: 'BEGINNER',
      instructions: '1. Place the pulleys at a high level. Grip the handles and step forward. 2. Bend your torso slightly forward. 3. With a slight bend in your elbows, pull your hands down and inward to meet in front of your waist. 4. Squeeze your pecs, then return to the start position under control.',
      tips: JSON.stringify(['Focus on the squeeze at the bottom', 'Keep your torso stable and do not swing', 'Maintain a constant elbow angle']),
      videoUrl: 'https://www.youtube.com/watch?v=WZMXX0A2T78',
      imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500&auto=format&fit=crop&q=60'
    },

    // Back
    {
      name: 'Conventional Deadlift',
      slug: 'conventional-deadlift',
      muscleGroup: 'Back',
      equipment: 'Barbell',
      difficulty: 'ADVANCED',
      instructions: '1. Stand with feet hip-width apart, shins 1 inch from the bar. 2. Bend at the hips and knees to grip the bar with a flat back. 3. Brace your core, pull your shoulder blades down, and drive through your legs to lift the bar. 4. Stand tall, locking out your hips, then lower under control.',
      tips: JSON.stringify(['Keep the bar close to your shins', 'Never round your lower back', 'Brace your abs like you are about to get punched']),
      videoUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q',
      imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Lat Pulldown',
      slug: 'lat-pulldown',
      muscleGroup: 'Back',
      equipment: 'Cable',
      difficulty: 'BEGINNER',
      instructions: '1. Sit at the pulldown station and adjust the knee pad. 2. Grab the bar with a wide overhand grip. 3. Pull the bar down to your upper chest while leaning slightly back. 4. Focus on drawing your elbows down and back. 5. Slowly return the bar to the start.',
      tips: JSON.stringify(['Pull with your elbows, not your hands', 'Keep your shoulders down and back', 'Control the weight on the way up']),
      videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc',
      imageUrl: 'https://images.unsplash.com/photo-1605296867304-46d5465a25f1?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Bent Over Barbell Row',
      slug: 'bent-over-barbell-row',
      muscleGroup: 'Back',
      equipment: 'Barbell',
      difficulty: 'INTERMEDIATE',
      instructions: '1. Hold a barbell with an overhand grip. Bend your knees slightly and hinge at the hips until your torso is almost parallel to the floor. 2. Pull the bar to your lower ribcage, keeping your elbows close to your body. 3. Squeeze your back muscles, then lower the bar to the start.',
      tips: JSON.stringify(['Keep your neck in a neutral position', 'Do not use momentum to swing the weight', 'Maintain a rigid spine']),
      videoUrl: 'https://www.youtube.com/watch?v=G8l_8chR5BE',
      imageUrl: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Pull-Ups',
      slug: 'pull-ups',
      muscleGroup: 'Back',
      equipment: 'Bodyweight',
      difficulty: 'INTERMEDIATE',
      instructions: '1. Hang from a pull-up bar with an overhand grip, hands wider than shoulder width. 2. Engage your lats and pull your body up until your chin clears the bar. 3. Lower yourself slowly to the dead hang position.',
      tips: JSON.stringify(['Avoid swinging or kicking (kipping)', 'Full range of motion is key', 'If too hard, use an resistance band for assistance']),
      videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g',
      imageUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=500&auto=format&fit=crop&q=60'
    },

    // Shoulders
    {
      name: 'Overhead Barbell Press',
      slug: 'overhead-barbell-press',
      muscleGroup: 'Shoulders',
      equipment: 'Barbell',
      difficulty: 'INTERMEDIATE',
      instructions: '1. Set the barbell at collarbone height. Grip the bar just outside shoulder width. 2. Unrack and brace your glutes and core. 3. Press the bar directly overhead, moving your head back slightly as the bar passes your face. 4. Lock out at the top, then lower under control.',
      tips: JSON.stringify(['Do not use your legs to bounce (unless push press)', 'Keep your forearms vertical under the bar', 'Squeeze your glutes to protect your lower back']),
      videoUrl: 'https://www.youtube.com/watch?v=2yjwXTZQDDI',
      imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Dumbbell Lateral Raise',
      slug: 'dumbbell-lateral-raise',
      muscleGroup: 'Shoulders',
      equipment: 'Dumbbell',
      difficulty: 'BEGINNER',
      instructions: '1. Stand tall holding dumbbells at your sides. 2. Keep a slight bend in your elbows and lean slightly forward. 3. Raise your arms out to the sides in a wide arc until they are parallel to the floor. 4. Lower them slowly.',
      tips: JSON.stringify(['Lead with your elbows', 'Do not raise above shoulder height', 'Avoid shrugging your traps']),
      videoUrl: 'https://www.youtube.com/watch?v=3VcKaXchenQ',
      imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Face Pulls',
      slug: 'face-pulls',
      muscleGroup: 'Shoulders',
      equipment: 'Cable',
      difficulty: 'BEGINNER',
      instructions: '1. Set pulley at upper-chest height with a rope attachment. 2. Grab the rope ends with thumbs pointing back. 3. Pull the center of the rope towards your nose, flaring your elbows and rotating your hands outward. 4. Squeeze rear delts and upper back, then release.',
      tips: JSON.stringify(['Focus on external rotation at the end', 'Keep your shoulders down, do not shrug', 'Use light weight and high control']),
      videoUrl: 'https://www.youtube.com/watch?v=V8dZ3AewnsY',
      imageUrl: 'https://images.unsplash.com/photo-1544033527-b192daee1f5b?w=500&auto=format&fit=crop&q=60'
    },

    // Legs
    {
      name: 'Barbell Back Squat',
      slug: 'barbell-back-squat',
      muscleGroup: 'Legs',
      equipment: 'Barbell',
      difficulty: 'ADVANCED',
      instructions: '1. Rest the bar on your upper traps. Unrack it and take two steps back. 2. Stand feet shoulder-width, toes slightly out. 3. Hinge at hips and bend knees, lowering your body as if sitting in a chair. 4. Descend until thighs are parallel to the floor. 5. Push through your mid-foot to stand up.',
      tips: JSON.stringify(['Keep your chest up', 'Drive knees outward on the way up', 'Keep your heels glued to the ground']),
      videoUrl: 'https://www.youtube.com/watch?v=U1wOPg58548',
      imageUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Romanian Deadlift',
      slug: 'romanian-deadlift',
      muscleGroup: 'Legs',
      equipment: 'Barbell',
      difficulty: 'INTERMEDIATE',
      instructions: '1. Hold a barbell at your hips. 2. Keep knees slightly bent and push your hips backwards, hinging at the waist. 3. Lower the bar along your thighs and shins, feeling a stretch in your hamstrings. 4. Squeeze glutes and return to standing.',
      tips: JSON.stringify(['Initiate with the hips, not by bending forward', 'Keep the bar touching your legs', 'Stop lowering when your hips stop moving back']),
      videoUrl: 'https://www.youtube.com/watch?v=JCXUYt5RQ0k',
      imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Leg Press',
      slug: 'leg-press',
      muscleGroup: 'Legs',
      equipment: 'Machine',
      difficulty: 'BEGINNER',
      instructions: '1. Sit in the machine and place feet shoulder-width on the sled. 2. Release safety latches. 3. Lower the sled slowly by bending your knees until they form a 90-degree angle. 4. Press the sled back up, but do not lock out your knees.',
      tips: JSON.stringify(['Do not let your tailbone lift off the pad', 'Never lock your knees at the top', 'Keep knees in line with toes']),
      videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ',
      imageUrl: 'https://images.unsplash.com/photo-1605296867424-35fc25c9212a?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Standing Calf Raise',
      slug: 'standing-calf-raise',
      muscleGroup: 'Legs',
      equipment: 'Machine',
      difficulty: 'BEGINNER',
      instructions: '1. Stand on the edge of the platform with the balls of your feet. Adjust pads on your shoulders. 2. Lower your heels as far as possible to stretch the calves. 3. Press up onto your toes as high as possible, squeezing the calf muscles. 4. Lower slowly.',
      tips: JSON.stringify(['Get a full stretch at the bottom', 'Pause at the top for maximum contraction', 'Do not bounce']),
      videoUrl: 'https://www.youtube.com/watch?v=YMmgqH8JnEU',
      imageUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=500&auto=format&fit=crop&q=60'
    },

    // Arms
    {
      name: 'Barbell Bicep Curl',
      slug: 'barbell-bicep-curl',
      muscleGroup: 'Arms',
      equipment: 'Barbell',
      difficulty: 'BEGINNER',
      instructions: '1. Stand tall holding a barbell with an underhand grip at shoulder-width. 2. Keep your elbows tucked to your sides. 3. Curl the bar up towards your chest, flexing the biceps. 4. Squeeze at the top, then slowly lower to starting position.',
      tips: JSON.stringify(['Do not swing your body', 'Keep elbows fixed in place', 'Full extension at the bottom']),
      videoUrl: 'https://www.youtube.com/watch?v=ykJmrZ5v0Oo',
      imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Hammer Curl',
      slug: 'hammer-curl',
      muscleGroup: 'Arms',
      equipment: 'Dumbbell',
      difficulty: 'BEGINNER',
      instructions: '1. Hold dumbbells in each hand with a neutral grip (palms facing each other). 2. Keep elbows tucked. 3. Curl the dumbbells up, maintaining the neutral wrist position. 4. Squeeze and lower slowly.',
      tips: JSON.stringify(['Keep wrists rigid', 'Focus on the brachialis and forearm muscles', 'No swinging']),
      videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4',
      imageUrl: 'https://images.unsplash.com/photo-1605296867304-46d5465a25f1?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Tricep Overhead Extension',
      slug: 'tricep-overhead-extension',
      muscleGroup: 'Arms',
      equipment: 'Dumbbell',
      difficulty: 'BEGINNER',
      instructions: '1. Sit on a short bench. Grab a dumbbell with both hands in a diamond grip. 2. Raise it directly overhead. 3. Keeping your elbows close to your ears, bend your elbows to lower the weight behind your head. 4. Flex your triceps to press it back up.',
      tips: JSON.stringify(['Keep elbows pointing forward, not flared out', 'Brace core to prevent arching back', 'Go deep enough for a good stretch']),
      videoUrl: 'https://www.youtube.com/watch?v=YbX7Wd8jQ-Q',
      imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Tricep Rope Pushdown',
      slug: 'tricep-rope-pushdown',
      muscleGroup: 'Arms',
      equipment: 'Cable',
      difficulty: 'BEGINNER',
      instructions: '1. Attach a rope to a high pulley. Grab rope with neutral grip. 2. Tuck elbows to your sides. 3. Push the rope down, spreading the ends of the rope at the bottom of the movement. 4. Squeeze triceps, then slowly return.',
      tips: JSON.stringify(['Pin elbows to your ribs', 'Keep your shoulders static', 'Get the full spread at the bottom']),
      videoUrl: 'https://www.youtube.com/watch?v=2-LAMcpzODU',
      imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500&auto=format&fit=crop&q=60'
    },

    // Core
    {
      name: 'Hanging Leg Raise',
      slug: 'hanging-leg-raise',
      muscleGroup: 'Core',
      equipment: 'Bodyweight',
      difficulty: 'INTERMEDIATE',
      instructions: '1. Hang from a pull-up bar. 2. Keep your legs straight or slightly bent. 3. Raise your legs until they are parallel to the floor, using your abs. 4. Lower them slowly to prevent swinging.',
      tips: JSON.stringify(['Do not swing your torso', 'Engage your lower abs to lift, not your hip flexors', 'Control the down phase']),
      videoUrl: 'https://www.youtube.com/watch?v=hdnyrHs5Ky8',
      imageUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Ab Wheel Rollout',
      slug: 'ab-wheel-rollout',
      muscleGroup: 'Core',
      equipment: 'Bodyweight',
      difficulty: 'ADVANCED',
      instructions: '1. Kneel on the floor and hold the ab wheel. 2. Roll the wheel forward, extending your body. Keep core tight and back slightly rounded. 3. Extend as far as possible without letting your lower back sag. 4. Pull yourself back to the start.',
      tips: JSON.stringify(['Do not let your back arch', 'Squeeze glutes and brace abs throughout', 'Start with a short range of motion if needed']),
      videoUrl: 'https://www.youtube.com/watch?v=rqiQtARsKEM',
      imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Plank',
      slug: 'plank',
      muscleGroup: 'Core',
      equipment: 'Bodyweight',
      difficulty: 'BEGINNER',
      instructions: '1. Place your forearms on the floor, elbows under shoulders. 2. Extend your legs straight behind you, toes tucked. 3. Create a straight line from head to heels. 4. Hold this position while bracing your abs and glutes.',
      tips: JSON.stringify(['Do not let your hips sag or lift too high', 'Keep breathing steadily', 'Keep neck neutral by looking down']),
      videoUrl: 'https://www.youtube.com/watch?v=pSHjTRCQxIw',
      imageUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=500&auto=format&fit=crop&q=60'
    },

    // Full Body
    {
      name: 'Burpees',
      slug: 'burpees',
      muscleGroup: 'Full Body',
      equipment: 'Bodyweight',
      difficulty: 'INTERMEDIATE',
      instructions: '1. Stand tall. 2. Drop into a squat and place hands on the floor. 3. Jump feet back into a push-up position, lower chest to floor. 4. Press chest back up, jump feet forward. 5. Leap explosively into the air, reaching hands overhead. 6. Repeat immediately.',
      tips: JSON.stringify(['Maintain a fluid pace', 'Land softly on your feet', 'Brace core on the push-up phase']),
      videoUrl: 'https://www.youtube.com/watch?v=TU8QYVW0gDU',
      imageUrl: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=500&auto=format&fit=crop&q=60'
    },
    {
      name: 'Kettlebell Swing',
      slug: 'kettlebell-swing',
      muscleGroup: 'Full Body',
      equipment: 'Kettlebell',
      difficulty: 'INTERMEDIATE',
      instructions: '1. Stand feet wider than shoulder width. Place kettlebell 1 foot ahead. 2. Hinge at hips to grab the bell. 3. Hike it back between your legs. 4. Snaps hips forward explosively, swinging the bell up to chest height. 5. Let it swing back down, hinging again.',
      tips: JSON.stringify(['This is a hip hinge, not a squat', 'Drive power from glutes and hamstrings', 'Keep your arms relaxed']),
      videoUrl: 'https://www.youtube.com/watch?v=sSESeQ5tUCo',
      imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&auto=format&fit=crop&q=60'
    }
  ];

  const exercises: { [key: string]: string } = {};

  for (const ex of exercisesData) {
    const created = await prisma.exercise.create({ data: ex });
    exercises[ex.slug] = created.id;
  }
  console.log(`Seeded ${exercisesData.length} exercises.`);

  console.log('Seeding workout plans...');
  const workoutPlansData = [
    {
      name: 'Full Body Blast',
      slug: 'full-body-blast',
      category: 'Full Body',
      difficulty: 'BEGINNER',
      duration: 45,
      calories: 350,
      description: 'A high-efficiency workout targeting all major muscle groups.',
      imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&auto=format&fit=crop&q=60',
      featured: true,
      exercises: [
        { slug: 'barbell-back-squat', sets: 3, reps: '10', restSeconds: 90 },
        { slug: 'flat-barbell-bench-press', sets: 3, reps: '10', restSeconds: 90 },
        { slug: 'lat-pulldown', sets: 3, reps: '12', restSeconds: 75 },
        { slug: 'dumbbell-lateral-raise', sets: 3, reps: '12', restSeconds: 60 },
        { slug: 'plank', sets: 3, reps: '60s hold', restSeconds: 45 }
      ]
    },
    {
      name: 'Upper Body Power',
      slug: 'upper-body-power',
      category: 'Strength',
      difficulty: 'INTERMEDIATE',
      duration: 60,
      calories: 400,
      description: 'Build size and strength in chest, back, shoulders, and arms.',
      imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&auto=format&fit=crop&q=60',
      featured: true,
      exercises: [
        { slug: 'flat-barbell-bench-press', sets: 4, reps: '8', restSeconds: 90 },
        { slug: 'bent-over-barbell-row', sets: 4, reps: '8', restSeconds: 90 },
        { slug: 'overhead-barbell-press', sets: 3, reps: '8', restSeconds: 90 },
        { slug: 'pull-ups', sets: 3, reps: 'to failure', restSeconds: 75 },
        { slug: 'barbell-bicep-curl', sets: 3, reps: '10', restSeconds: 60 },
        { slug: 'tricep-rope-pushdown', sets: 3, reps: '12', restSeconds: 60 }
      ]
    },
    {
      name: 'Leg Day Destroyer',
      slug: 'leg-day-destroyer',
      category: 'Hypertrophy',
      difficulty: 'ADVANCED',
      duration: 60,
      calories: 500,
      description: 'Demolish your lower body with high-intensity compound sets.',
      imageUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&auto=format&fit=crop&q=60',
      featured: true,
      exercises: [
        { slug: 'barbell-back-squat', sets: 4, reps: '6-8', restSeconds: 120 },
        { slug: 'romanian-deadlift', sets: 4, reps: '8-10', restSeconds: 90 },
        { slug: 'leg-press', sets: 3, reps: '12', restSeconds: 90 },
        { slug: 'standing-calf-raise', sets: 4, reps: '15', restSeconds: 60 }
      ]
    },
    {
      name: 'Push Day',
      slug: 'push-day',
      category: 'Strength',
      difficulty: 'INTERMEDIATE',
      duration: 50,
      calories: 380,
      description: 'Focused workout targeting chest, shoulders, and triceps.',
      imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=60',
      featured: false,
      exercises: [
        { slug: 'flat-barbell-bench-press', sets: 4, reps: '8-10', restSeconds: 90 },
        { slug: 'incline-dumbbell-press', sets: 3, reps: '10-12', restSeconds: 75 },
        { slug: 'overhead-barbell-press', sets: 3, reps: '8-10', restSeconds: 90 },
        { slug: 'dumbbell-lateral-raise', sets: 4, reps: '12-15', restSeconds: 60 },
        { slug: 'tricep-rope-pushdown', sets: 3, reps: '12', restSeconds: 60 }
      ]
    },
    {
      name: 'Pull Day',
      slug: 'pull-day',
      category: 'Strength',
      difficulty: 'INTERMEDIATE',
      duration: 50,
      calories: 380,
      description: 'Focused workout targeting back, biceps, and rear delts.',
      imageUrl: 'https://images.unsplash.com/photo-1605296867304-46d5465a25f1?w=600&auto=format&fit=crop&q=60',
      featured: false,
      exercises: [
        { slug: 'conventional-deadlift', sets: 3, reps: '5', restSeconds: 120 },
        { slug: 'pull-ups', sets: 4, reps: 'to failure', restSeconds: 90 },
        { slug: 'bent-over-barbell-row', sets: 3, reps: '8-10', restSeconds: 90 },
        { slug: 'face-pulls', sets: 4, reps: '12-15', restSeconds: 60 },
        { slug: 'hammer-curl', sets: 3, reps: '10-12', restSeconds: 60 }
      ]
    },
    {
      name: 'HIIT Fat Burner',
      slug: 'hiit-fat-burner',
      category: 'Cardio',
      difficulty: 'BEGINNER',
      duration: 30,
      calories: 450,
      description: 'Burn maximum calories in minimal time with high intensity intervals.',
      imageUrl: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=600&auto=format&fit=crop&q=60',
      featured: false,
      exercises: [
        { slug: 'burpees', sets: 4, reps: '45s work', restSeconds: 30 },
        { slug: 'kettlebell-swing', sets: 4, reps: '45s work', restSeconds: 30 },
        { slug: 'plank', sets: 4, reps: '45s hold', restSeconds: 30 }
      ]
    },
    {
      name: 'Core Crusher',
      slug: 'core-crusher',
      category: 'Core',
      difficulty: 'BEGINNER',
      duration: 20,
      calories: 150,
      description: 'Chisel your midsection with targeted abdominal exercises.',
      imageUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600&auto=format&fit=crop&q=60',
      featured: false,
      exercises: [
        { slug: 'hanging-leg-raise', sets: 3, reps: '12-15', restSeconds: 45 },
        { slug: 'ab-wheel-rollout', sets: 3, reps: '10', restSeconds: 60 },
        { slug: 'plank', sets: 3, reps: '90s hold', restSeconds: 45 }
      ]
    },
    {
      name: 'Athlete Conditioning',
      slug: 'athlete-conditioning',
      category: 'Conditioning',
      difficulty: 'ADVANCED',
      duration: 55,
      calories: 480,
      description: 'For advanced members aiming to improve speed, power, and coordination.',
      imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=60',
      featured: false,
      exercises: [
        { slug: 'barbell-back-squat', sets: 4, reps: '8', restSeconds: 90 },
        { slug: 'kettlebell-swing', sets: 4, reps: '15', restSeconds: 60 },
        { slug: 'burpees', sets: 4, reps: '15', restSeconds: 60 },
        { slug: 'pull-ups', sets: 3, reps: '8-10', restSeconds: 75 }
      ]
    }
  ];

  for (const wPlan of workoutPlansData) {
    const createdPlan = await prisma.workoutPlan.create({
      data: {
        name: wPlan.name,
        slug: wPlan.slug,
        category: wPlan.category,
        difficulty: wPlan.difficulty,
        duration: wPlan.duration,
        calories: wPlan.calories,
        description: wPlan.description,
        imageUrl: wPlan.imageUrl,
        featured: wPlan.featured,
      }
    });

    for (let i = 0; i < wPlan.exercises.length; i++) {
      const exItem = wPlan.exercises[i];
      const exerciseId = exercises[exItem.slug];
      if (exerciseId) {
        await prisma.workoutExercise.create({
          data: {
            workoutPlanId: createdPlan.id,
            exerciseId: exerciseId,
            sets: exItem.sets,
            reps: exItem.reps,
            restSeconds: exItem.restSeconds,
            order: i + 1,
          }
        });
      }
    }
  }
  console.log(`Seeded ${workoutPlansData.length} workout plans with mapped exercises.`);

  console.log('Seeding gym locations...');
  const commonAmenities = JSON.stringify(['WiFi', 'Cardio Zone', 'CrossFit Area', 'Protein Bar & Cafe', 'Showers & Lockers', 'Steam Bath']);
  const premiumAmenities = JSON.stringify(['WiFi', 'Cardio Zone', 'CrossFit Area', 'Protein Bar & Cafe', 'Showers & Lockers', 'Steam & Sauna', 'Valet Parking', 'Swimming Pool', 'Recovery Lounge']);

  const locationsData = [
    { name: 'AB Fitness - Bandra West', city: 'Mumbai', state: 'Maharashtra', address: '4th Floor, Link Square Mall, Linking Road, Bandra West', phone: '+91 98765 43210', email: 'bandra@abfitness.in', lat: 19.0607, lng: 72.8362, amenities: premiumAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.8 },
    { name: 'AB Fitness - Andheri East', city: 'Mumbai', state: 'Maharashtra', address: 'Times Square Building, JB Nagar, Andheri Kurla Road', phone: '+91 98765 43211', email: 'andheri@abfitness.in', lat: 19.1155, lng: 72.8756, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.6 },
    { name: 'AB Fitness - South Bombay', city: 'Mumbai', state: 'Maharashtra', address: 'ground Floor, Mittal Tower, Nariman Point', phone: '+91 98765 43212', email: 'sobo@abfitness.in', lat: 18.9272, lng: 72.8236, amenities: premiumAmenities, timings: '6:00 AM - 11:00 PM', rating: 4.9 },
    
    { name: 'AB Fitness - Connaught Place', city: 'Delhi', state: 'Delhi', address: 'Outer Circle, Connaught Place, near Rajiv Chowk Metro', phone: '+91 98765 43213', email: 'cp@abfitness.in', lat: 28.6304, lng: 77.2177, amenities: premiumAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.7 },
    { name: 'AB Fitness - South Ext', city: 'Delhi', state: 'Delhi', address: 'Main Market, South Extension II', phone: '+91 98765 43214', email: 'southext@abfitness.in', lat: 28.5684, lng: 77.2215, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.5 },
    { name: 'AB Fitness - Dwarka', city: 'Delhi', state: 'Delhi', address: '2nd Floor, Sector 10 Market, Dwarka', phone: '+91 98765 43215', email: 'dwarka@abfitness.in', lat: 28.5822, lng: 77.0500, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.6 },
    
    { name: 'AB Fitness - Indiranagar', city: 'Bengaluru', state: 'Karnataka', address: '100 Feet Road, Hal 2nd Stage, Indiranagar', phone: '+91 98765 43216', email: 'indiranagar@abfitness.in', lat: 12.9719, lng: 77.6412, amenities: premiumAmenities, timings: '5:30 AM - 10:30 PM', rating: 4.9 },
    { name: 'AB Fitness - Koramangala', city: 'Bengaluru', state: 'Karnataka', address: '80 Feet Road, 4th Block, Koramangala', phone: '+91 98765 43217', email: 'koramangala@abfitness.in', lat: 12.9352, lng: 77.6244, amenities: premiumAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.8 },
    { name: 'AB Fitness - HSR Layout', city: 'Bengaluru', state: 'Karnataka', address: '14th Main, Sector 7, HSR Layout', phone: '+91 98765 43218', email: 'hsr@abfitness.in', lat: 12.9105, lng: 77.6450, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.7 },
    
    { name: 'AB Fitness - Koregaon Park', city: 'Pune', state: 'Maharashtra', address: 'Lane 5, Koregaon Park', phone: '+91 98765 43219', email: 'kp@abfitness.in', lat: 18.5362, lng: 73.8940, amenities: premiumAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.8 },
    { name: 'AB Fitness - Kothrud', city: 'Pune', state: 'Maharashtra', address: 'Paud Road, near Kothrud Depot', phone: '+91 98765 43220', email: 'kothrud@abfitness.in', lat: 18.5074, lng: 73.8077, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.6 },
    
    { name: 'AB Fitness - Gachibowli', city: 'Hyderabad', state: 'Telangana', address: 'SLN Terminus, Gachibowli', phone: '+91 98765 43221', email: 'gachibowli@abfitness.in', lat: 17.4483, lng: 78.3741, amenities: premiumAmenities, timings: '5:30 AM - 10:30 PM', rating: 4.8 },
    { name: 'AB Fitness - Jubilee Hills', city: 'Hyderabad', state: 'Telangana', address: 'Road No. 36, Jubilee Hills', phone: '+91 98765 43222', email: 'jubileehills@abfitness.in', lat: 17.4325, lng: 78.4075, amenities: premiumAmenities, timings: '6:00 AM - 11:00 PM', rating: 4.9 },
    
    { name: 'AB Fitness - Adyar', city: 'Chennai', state: 'Tamil Nadu', address: 'Sardar Patel Road, Adyar', phone: '+91 98765 43223', email: 'adyar@abfitness.in', lat: 13.0063, lng: 80.2574, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.7 },
    { name: 'AB Fitness - Anna Nagar', city: 'Chennai', state: 'Tamil Nadu', address: '2nd Avenue, Anna Nagar', phone: '+91 98765 43224', email: 'annanagar@abfitness.in', lat: 13.0850, lng: 80.2101, amenities: premiumAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.8 },
    
    { name: 'AB Fitness - SG Highway', city: 'Ahmedabad', state: 'Gujarat', address: 'Shivalik Shilp, SG Highway', phone: '+91 98765 43225', email: 'sg@abfitness.in', lat: 23.0225, lng: 72.5714, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.6 },
    
    { name: 'AB Fitness - Salt Lake', city: 'Kolkata', state: 'West Bengal', address: 'Sector V, Salt Lake', phone: '+91 98765 43226', email: 'saltlake@abfitness.in', lat: 22.5726, lng: 88.4081, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.7 },
    { name: 'AB Fitness - Ballygunge', city: 'Kolkata', state: 'West Bengal', address: 'Ballygunge Circular Road', phone: '+91 98765 43227', email: 'ballygunge@abfitness.in', lat: 22.5280, lng: 88.3659, amenities: premiumAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.8 },
    
    { name: 'AB Fitness - Sector 43', city: 'Gurugram', state: 'Haryana', address: 'Golf Course Road, Sector 43', phone: '+91 98765 43228', email: 'sec43@abfitness.in', lat: 28.4595, lng: 77.0266, amenities: premiumAmenities, timings: '5:30 AM - 11:00 PM', rating: 4.9 },
    { name: 'AB Fitness - Sector 62', city: 'Noida', state: 'Uttar Pradesh', address: 'Stellar IT Park, Sector 62', phone: '+91 98765 43229', email: 'sec62@abfitness.in', lat: 28.6280, lng: 77.3780, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.6 },
    { name: 'AB Fitness - Malviya Nagar', city: 'Jaipur', state: 'Rajasthan', address: 'Apex Circle, Malviya Nagar', phone: '+91 98765 43230', email: 'jaipur@abfitness.in', lat: 26.8530, lng: 75.8047, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.6 },
    { name: 'AB Fitness - Sector 17', city: 'Chandigarh', state: 'Chandigarh', address: 'Plaza, Sector 17', phone: '+91 98765 43231', email: 'chandigarh@abfitness.in', lat: 30.7410, lng: 76.7821, amenities: premiumAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.8 },
    { name: 'AB Fitness - Hazratganj', city: 'Lucknow', state: 'Uttar Pradesh', address: 'Shahnajaf Road, Hazratganj', phone: '+91 98765 43232', email: 'lucknow@abfitness.in', lat: 26.8467, lng: 80.9462, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.7 },
    { name: 'AB Fitness - Kakkanad', city: 'Kochi', state: 'Kerala', address: 'Infopark Road, Kakkanad', phone: '+91 98765 43233', email: 'kochi@abfitness.in', lat: 9.9816, lng: 76.3507, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.6 },
    { name: 'AB Fitness - Vijay Nagar', city: 'Indore', state: 'Madhya Pradesh', address: 'Vijay Nagar Square', phone: '+91 98765 43234', email: 'indore@abfitness.in', lat: 22.7533, lng: 75.8937, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.7 },
    { name: 'AB Fitness - VIP Road', city: 'Visakhapatnam', state: 'Andhra Pradesh', address: 'VIP Road, near Siripuram', phone: '+91 98765 43235', email: 'vizag@abfitness.in', lat: 17.7230, lng: 83.3150, amenities: commonAmenities, timings: '6:00 AM - 10:00 PM', rating: 4.6 }
  ];

  for (const loc of locationsData) {
    await prisma.gymLocation.create({
      data: {
        name: loc.name,
        city: loc.city,
        state: loc.state,
        address: loc.address,
        phone: loc.phone,
        email: loc.email,
        lat: loc.lat,
        lng: loc.lng,
        amenities: loc.amenities,
        timings: loc.timings,
        rating: loc.rating,
        active: true,
        imageUrl: `https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=60`
      }
    });
  }
  console.log(`Seeded ${locationsData.length} gym locations across India.`);

  console.log('Database seeding complete!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
