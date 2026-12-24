/* All editable content lives here. Replace the sample values with the gym's real details. */
const CONFIG = {
  name: 'Forgeline',
  phone: '+1 555 010 0199',            // sample number
  whatsapp: '15550100199',             // digits only, with country code
  email: 'hello@forgeline.example',    // sample address
  address: '12 Sample Street, Your City',
  mapQuery: 'fitness centre',          // put the gym's address here
  hours: [['Monday – Friday', '5:00 AM – 11:00 PM'], ['Saturday', '6:00 AM – 10:00 PM'], ['Sunday', '7:00 AM – 8:00 PM']]
};

const THEMES = [
  ['ember', 'Ember (default)', '#121110', '#ff6a1f'],
  ['warm-earth', 'Warm Earth', '#a84a30', '#9caf88'],
  ['luxury', 'Luxury', '#6d1a2e', '#e6cf9c'],
  ['corporate', 'Modern Corporate', '#14284b', '#ff8a1e'],
  ['nature', 'Nature', '#1f4d36', '#e58c9d'],
  ['minimal', 'Minimal', '#111111', '#f3efe6'],
  ['ocean', 'Ocean', '#0c6169', '#ff7d66'],
  ['creative', 'Creative', '#4b248f', '#ffd23f'],
  ['soft-luxury', 'Soft Luxury', '#6b4a3c', '#e3aeb4'],
  ['fresh', 'Fresh', '#2f3638', '#7fe0b8'],
  ['elegant', 'Elegant', '#565d27', '#efe6c4']
];

/* name, category, image, level, duration, description */
const PROGRAMS = [
  ['Weight Training', 'Strength', 'weights', 'All levels', '60 min', 'Learn the main lifts with sound technique and add load at a steady pace.'],
  ['Strength & Conditioning', 'Strength', 'squat', 'Intermediate', '60 min', 'Heavy compound work paired with conditioning to build usable power.'],
  ['Personal Training', 'Coaching', 'personal', 'All levels', '45–60 min', 'One coach, one plan, built around your goals and your schedule.'],
  ['Weight Loss Programs', 'Cardio', 'loss', 'Beginner', '45 min', 'Sustainable training and habit coaching for gradual, realistic progress.'],
  ['Muscle Building', 'Strength', 'muscle', 'Intermediate', '60 min', 'Structured volume, progressive overload and recovery guidance.'],
  ['Cross Training', 'Conditioning', 'cross', 'Intermediate', '50 min', 'Varied sessions mixing weights, gymnastics and engine work.'],
  ['HIIT Workouts', 'Cardio', 'hiit', 'Advanced', '30 min', 'Short, hard intervals with coached scaling for every round.'],
  ['Functional Training', 'Conditioning', 'functional', 'All levels', '45 min', 'Push, pull, carry and rotate so daily life feels easier.'],
  ['Cardio Training', 'Cardio', 'cardio', 'Beginner', '30–45 min', 'Treadmill, bike and rower sessions guided by effort zones.'],
  ['Group Fitness', 'Group', 'group', 'All levels', '45 min', 'Coached classes with music, energy and people who show up.'],
  ['Yoga & Mobility', 'Group', 'yoga', 'All levels', '60 min', 'Improve range of motion, breathing and recovery between hard days.'],
  ['Boxing & Combat Fitness', 'Conditioning', 'boxing', 'All levels', '50 min', 'Grip, footwork and rounds that build stamina and focus.']
];

/* name, photo, role, speciality, experience, certifications, bio. Sample profiles. */
const TRAINERS = [
  ['Arman Vale', 't1', 'Head Strength Coach', 'Powerlifting & hypertrophy', '9 years', 'CSCS, First Aid (sample)', 'Coaches lifters from their first barbell session to their first meet.'],
  ['Nadia Cole', 't2', 'Performance Coach', 'Conditioning & HIIT', '7 years', 'CPT, HIIT Level 2 (sample)', 'Builds engines with clear, scalable interval programmes.'],
  ['Jonas Reed', 't3', 'Functional Coach', 'Cross training & mobility', '6 years', 'CF-L2, Mobility (sample)', 'Focuses on moving well before moving heavy.'],
  ['Mira Solan', 't4', 'Wellness Coach', 'Core, fat loss & habits', '8 years', 'CPT, Nutrition L1 (sample)', 'Helps members build routines that survive busy weeks.']
];

/* name, period, popular, benefits */
const PLANS = [
  ['Monthly', '1 month', false, ['Full gym floor access', 'Locker and showers', 'Induction session']],
  ['Quarterly', '3 months', false, ['Everything in Monthly', 'Group classes', 'One fitness assessment']],
  ['Half-Yearly', '6 months', false, ['Everything in Quarterly', 'Progress review each month', 'Guest pass']],
  ['Annual', '12 months', true, ['Everything in Half-Yearly', 'Personalised starter plan', 'Membership freeze option']],
  ['Personal Training', 'Session package', false, ['One-to-one coaching', 'Personal workout plan', 'Progress tracking']],
  ['Premium', '12 months', false, ['Everything in Annual', 'Monthly coaching sessions', 'Priority class booking']]
];
/* comparison table: feature, one value per plan in PLANS order (1 = included) */
const COMPARE = [
  ['Gym floor access', [1, 1, 1, 1, 1, 1]],
  ['Locker & showers', [1, 1, 1, 1, 1, 1]],
  ['Group classes', [0, 1, 1, 1, 0, 1]],
  ['Fitness assessment', [0, 1, 1, 1, 1, 1]],
  ['Personalised plan', [0, 0, 0, 1, 1, 1]],
  ['One-to-one coaching', [0, 0, 0, 0, 1, 1]],
  ['Priority booking', [0, 0, 0, 0, 0, 1]]
];

/* image, label */
const FACILITIES = [['equipment', 'Modern equipment'], ['zone', 'Strength area'], ['cardio', 'Cardio section'], ['freeweights', 'Free weights'], ['cross', 'Functional zone'], ['lockers', 'Locker rooms'], ['showers', 'Shower facilities'], ['studio', 'Group studio'], ['reception', 'Reception & lounge'], ['parking', 'Parking']];
const GALLERY = [['about1', 'Gym interior'], ['press', 'Training session'], ['pullup', 'Pull-up work'], ['kit', 'Equipment'], ['group', 'Group workout'], ['squat', 'Heavy squats'], ['coach', 'Coached rows'], ['ropes', 'Deadlift platform'], ['sunset', 'Outdoor yoga event'], ['stretch', 'Recovery'], ['boxing', 'Grip and focus'], ['mat', 'Core session']];

/* index 0 = Monday: time, class, trainer index, duration, category */
const SCHEDULE = [
  [['06:00', 'Barbell Basics', 0, '60 min', 'Strength'], ['09:30', 'Core & Mobility', 3, '45 min', 'Mobility'], ['18:00', 'HIIT 30', 1, '30 min', 'Cardio'], ['19:30', 'Boxing Fitness', 2, '50 min', 'Combat']],
  [['07:00', 'Functional Circuit', 2, '45 min', 'Functional'], ['12:30', 'Lunch Express', 1, '30 min', 'Cardio'], ['18:30', 'Muscle Lab', 0, '60 min', 'Strength']],
  [['06:00', 'Engine Room', 1, '45 min', 'Cardio'], ['10:00', 'Yoga Flow', 3, '60 min', 'Mobility'], ['18:00', 'Cross Training', 2, '50 min', 'Functional']],
  [['07:00', 'Barbell Basics', 0, '60 min', 'Strength'], ['17:30', 'Group Burn', 3, '45 min', 'Group'], ['19:00', 'Boxing Fitness', 2, '50 min', 'Combat']],
  [['06:30', 'HIIT 30', 1, '30 min', 'Cardio'], ['12:30', 'Core & Mobility', 3, '45 min', 'Mobility'], ['18:00', 'Strength Club', 0, '75 min', 'Strength']],
  [['08:00', 'Team Workout', 2, '60 min', 'Group'], ['10:00', 'Yoga Flow', 3, '60 min', 'Mobility'], ['11:30', 'Boxing Fitness', 1, '50 min', 'Combat']],
  [['09:00', 'Recovery & Stretch', 3, '45 min', 'Mobility'], ['10:30', 'Open Lifting', 0, '90 min', 'Strength']]
];

/* sample stories until members give written consent: name, image, duration, achievement, quote */
const STORIES = [
  ['Sample member A', 'strength', '6 months', 'Built confidence on the deadlift platform', 'Replace this with a member’s own words, shared with written consent.'],
  ['Sample member B', 'about2', '4 months', 'Made three sessions a week a habit', 'Describe the real journey: starting point, training and what changed.']
];

/* sample text: name, membership, photo, quote. No star ratings until verified. */
const TESTIMONIALS = [
  ['Sample member', 'Annual membership', 't1', 'The coaches explain the why behind every set. I stopped guessing and started training.'],
  ['Sample member', 'Quarterly membership', 't2', 'Classes are hard but scaled well. I never feel left behind.'],
  ['Sample member', 'Personal training', 't4', 'My plan fits around shift work, which is why I have stuck with it.'],
  ['Sample member', 'Premium membership', 't3', 'Clean floor, good kit and people who rerack their weights.']
];

/* title, category, image, paragraphs */
const POSTS = [
  ['How to start strength training', 'Workout tips', 'press', ['Begin with two or three full-body sessions a week built on a squat, a hinge, a push, a pull and a carry.', 'Use a load you can control for every repetition, leaving two or three in reserve. Add a little weight or a repetition when all sets feel solid.', 'Ask a coach to check your technique before you chase numbers.']],
  ['Protein, plates and plain sense', 'Nutrition', 'kit', ['Build each meal around a protein source, vegetables or fruit, a carbohydrate and some healthy fat.', 'Spread protein across the day and drink water regularly. Supplements are optional; food comes first.', 'For medical conditions or a structured diet, speak to a registered dietitian.']],
  ['Weight management without extremes', 'Weight management', 'loss', ['Gradual change is easier to keep. Small, repeatable habits beat short, severe diets.', 'Combine strength training with daily walking and regular sleep.', 'Track trends over weeks, not single weigh-ins.']],
  ['Progressive overload explained', 'Strength', 'squat', ['Muscles adapt to what you ask of them. Ask a little more over time: load, repetitions, sets or control.', 'Change one thing at a time and keep a training log.', 'Plan lighter weeks when performance stalls and fatigue builds.']],
  ['Showing up when motivation dips', 'Motivation', 'hero', ['Set training times like appointments.', 'Lower the bar on hard days: promise yourself ten minutes and decide after that.', 'Train with a partner or a class so someone expects you.']],
  ['Recovery is part of training', 'Recovery', 'stretch', ['Sleep seven to nine hours where you can.', 'Use easy movement and mobility work between hard sessions.', 'Sharp or persistent pain is a reason to stop and get checked.']],
  ['What’s new on the floor', 'Gym news', 'zone', ['This is a sample news post. Use it to announce new classes, equipment, opening hours and events.', 'Edit the text in js/data.js.']]
];
