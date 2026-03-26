import { v4 as uuidv4 } from 'uuid';

const firstNames = [
  'Aarav',
  'Vivaan',
  'Aditya',
  'Arjun',
  'Kabir',
  'Ishaan',
  'Krishna',
  'Rohan',
  'Rahul',
  'Siddharth',
  'Anaya',
  'Aadhya',
  'Diya',
  'Ira',
  'Kiara',
  'Meera',
  'Myra',
  'Priya',
  'Riya',
  'Sanya',
];

const lastNames = [
  'Sharma',
  'Verma',
  'Gupta',
  'Patel',
  'Mehta',
  'Reddy',
  'Iyer',
  'Nair',
  'Chatterjee',
  'Mukherjee',
  'Singh',
  'Kaur',
  'Jain',
  'Agarwal',
  'Bansal',
  'Shetty',
  'Desai',
  'Yadav',
  'Khan',
  'Roy',
];

const muscleGroups = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'];
const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[randInt(0, arr.length - 1)];
}

function daysFromNow(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
}

function formatMoney(amount) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}

export function seedAdminData() {
  const plans = [
    { id: 'plan_basic', name: 'Basic', priceMonthly: 1499, perks: ['Gym access', '1x weekly class', 'Standard support'] },
    { id: 'plan_premium', name: 'Premium', priceMonthly: 2499, perks: ['Gym + classes', '2x PT sessions', 'Priority support'] },
    { id: 'plan_elite', name: 'Elite', priceMonthly: 3999, perks: ['All access', 'Weekly PT', 'VIP lounge', 'Nutrition check-ins'] },
  ];

  const members = Array.from({ length: 60 }).map((_, i) => {
    const status = i % 11 === 0 ? 'Suspended' : i % 13 === 0 ? 'Expired' : i % 7 === 0 ? 'Expiring' : 'Active';
    const plan = i % 9 === 0 ? plans[2] : i % 4 === 0 ? plans[1] : plans[0];
    const expiry =
      status === 'Expired'
        ? daysFromNow(-randInt(2, 40))
        : status === 'Expiring'
          ? daysFromNow(randInt(1, 12))
          : daysFromNow(randInt(14, 90));

    const first = pick(firstNames);
    const last = pick(lastNames);
    const joined = daysFromNow(-randInt(25, 700));
    const avatarSeed = `${first}-${last}-${i}`;
    return {
      id: uuidv4(),
      firstName: first,
      lastName: last,
      email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@gymfit.in`,
      phone: `+91 ${randInt(70000, 99999)} ${randInt(10000, 99999)}`,
      status,
      planId: plan.id,
      planName: plan.name,
      expiryDate: expiry.toISOString(),
      joinedAt: joined.toISOString(),
      avatarUrl: `https://api.dicebear.com/9.x/identicon/svg?seed=${encodeURIComponent(avatarSeed)}`,
      notes:
        status === 'Suspended'
          ? 'Account on hold (payment issue).'
          : status === 'Expiring'
            ? 'Renewal due soon.'
            : status === 'Expired'
              ? 'Membership expired. Needs reactivation.'
              : 'In good standing.',
      tags: i % 10 === 0 ? ['VIP'] : i % 6 === 0 ? ['PT'] : [],
    };
  });

  const now = new Date();
  const checkIns = Array.from({ length: 90 }).map((_, i) => {
    const member = members[randInt(0, members.length - 1)];
    const minutesAgo = randInt(10, 60 * 24 * 14);
    const ts = new Date(now.getTime() - minutesAgo * 60 * 1000);
    return {
      id: uuidv4(),
      memberId: member.id,
      memberName: `${member.firstName} ${member.lastName}`,
      occurredAt: ts.toISOString(),
      method: i % 5 === 0 ? 'Manual' : 'QR',
    };
  });

  const programs = [
    {
      id: uuidv4(),
      name: 'Hypertrophy Split (5 days)',
      weeks: 6,
      assignedTo: 'All Members',
      exercises: Array.from({ length: 10 }).map((_, j) => ({
        id: uuidv4(),
        name: j % 3 === 0 ? 'Barbell Bench Press' : j % 3 === 1 ? 'Lat Pulldown' : 'Back Squat',
        muscleGroup: pick(muscleGroups),
        sets: randInt(3, 5),
        reps: randInt(6, 12),
        weight: randInt(20, 120),
        difficulty: pick(difficulties),
      })),
    },
    {
      id: uuidv4(),
      name: 'Athletic Conditioning (3 days)',
      weeks: 4,
      assignedTo: 'Group: Athletes',
      exercises: Array.from({ length: 8 }).map((_, j) => ({
        id: uuidv4(),
        name: j % 2 === 0 ? 'Kettlebell Swings' : 'Row Erg Intervals',
        muscleGroup: pick(muscleGroups),
        sets: randInt(3, 6),
        reps: randInt(8, 20),
        weight: randInt(12, 48),
        difficulty: pick(difficulties),
      })),
    },
  ];

  const mealTemplates = [
    {
      id: uuidv4(),
      name: 'Lean Bulk Day',
      calories: 2850,
      meals: [
        { name: 'Breakfast', items: ['Greek yogurt', 'Oats', 'Berries'], proteinG: 38 },
        { name: 'Lunch', items: ['Chicken bowl', 'Rice', 'Avocado'], proteinG: 52 },
        { name: 'Dinner', items: ['Salmon', 'Potatoes', 'Salad'], proteinG: 46 },
      ],
      assignedTo: 'Group: Premium+',
    },
    {
      id: uuidv4(),
      name: 'Cutting Day',
      calories: 1950,
      meals: [
        { name: 'Breakfast', items: ['Egg whites', 'Spinach', 'Toast'], proteinG: 34 },
        { name: 'Lunch', items: ['Turkey wrap', 'Side salad'], proteinG: 45 },
        { name: 'Dinner', items: ['Lean beef', 'Veg mix'], proteinG: 48 },
      ],
      assignedTo: 'All Members',
    },
  ];

  const supplements = [
    { id: uuidv4(), name: 'Creatine', time: 'Anytime', dose: '5g', assignedTo: 'All Members' },
    { id: uuidv4(), name: 'Whey Protein', time: 'Post-workout', dose: '1 scoop', assignedTo: 'Group: Strength' },
    { id: uuidv4(), name: 'Omega-3', time: 'Morning', dose: '2 caps', assignedTo: 'Group: Premium+' },
  ];

  const staff = [
    { id: uuidv4(), name: 'Arjun Mehta', role: 'Owner', email: 'arjun@gymfit.in', status: 'Active' },
    { id: uuidv4(), name: 'Priya Sharma', role: 'Admin', email: 'priya@gymfit.in', status: 'Active' },
    { id: uuidv4(), name: 'Rohan Singh', role: 'Trainer', email: 'rohan@gymfit.in', status: 'Active' },
    { id: uuidv4(), name: 'Meera Nair', role: 'Front Desk', email: 'meera@gymfit.in', status: 'Active' },
  ];

  const settings = {
    gymName: 'GymFit Pro — Bengaluru',
    address: '12, MG Road, Bengaluru, Karnataka',
    hours: {
      monFri: '06:00 - 22:00',
      sat: '08:00 - 20:00',
      sun: '09:00 - 18:00',
    },
    notifications: {
      expiringSubs: true,
      paymentFailed: true,
      marketingBroadcasts: false,
    },
  };

  const activeMembers = members.filter((m) => m.status === 'Active' || m.status === 'Expiring').length;
  const expiring = members.filter((m) => m.status === 'Expiring').length;

  const revenueMonthly = members.reduce((sum, m) => {
    if (m.status === 'Active' || m.status === 'Expiring') {
      const plan = plans.find((p) => p.id === m.planId);
      return sum + (plan?.priceMonthly ?? 0);
    }
    return sum;
  }, 0);

  const kpis = {
    activeMembers,
    todayCheckIns: checkIns.filter((c) => new Date(c.occurredAt).toDateString() === new Date().toDateString()).length,
    revenueMtd: formatMoney(revenueMonthly * 0.75),
    expiringSubs: expiring,
  };

  return {
    auth: { isAuthed: false, user: null },
    kpis,
    plans,
    members,
    checkIns,
    programs,
    mealTemplates,
    supplements,
    staff,
    settings,
  };
}

