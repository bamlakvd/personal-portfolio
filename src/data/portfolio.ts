export const profile = {
  name: 'Beamlak Tesfaye',
  role: 'Computer Engineering Student',
  location: 'Dubai, UAE',
  availability: 'Seeking internship opportunities in AI/ML, software development, and web development.',
  university: 'University of Dubai',
  degree: 'B.Sc. Computer Engineering',
  expectedGraduation: 'June 2027',
  gpa: '3.98',
  intro:
    'I build, experiment, and learn across software, data, and hardware. This is a home for selected projects, the ideas behind them, and the work I’m growing toward.',
  bio:
    'I’m a Computer Engineering student at the University of Dubai, pursuing a B.Sc. and expecting to graduate in June 2027. I’m interested in AI and machine learning, software development, and web development, and I’m seeking internship opportunities. My projects include a MATLAB heart disease prediction application, a Django weather app, and a Flutter food inventory app. I enjoy building practical projects and working with Python, MATLAB, Django, Flutter, and Git.',
  email: 'btesfaye269@gmail.com',
  github: 'https://github.com/bamlakvd',
  cvUrl: '/Beamlak_Tesfaye_CV.pdf',
  linkedin: 'https://www.linkedin.com/in/beamlak-tesfaye-0a02ba294/',
};

export const projects = [
  {
    slug: 'heart-disease-prediction',
    index: '01',
    name: 'Tirta',
    title: 'Heart Disease Prediction App',
    year: '2026',
    category: 'Machine learning · MATLAB',
    summary:
      'An interactive MATLAB application for exploring heart-disease risk classification with a 918-record dataset.',
    details: [
      'Compared machine-learning algorithms and evaluated performance using AUC, F1-score, recall, and error rate.',
      'Selected Kernel SVM as the best-performing model, achieving 86.4% accuracy on the dataset.',
      'Built an interactive MATLAB App Designer interface to collect inputs, process data, and display a predicted risk classification.',
    ],
    technologies: ['MATLAB', 'Kernel SVM', 'MATLAB App Designer'],
    featured: true,
  },
  {
    slug: 'weather-web-application',
    index: '02',
    name: 'Weather',
    title: 'Weather Information Web Application',
    year: '2025',
    category: 'Web development · Django',
    summary:
      'A Django web application that retrieves current weather information through a REST API.',
    details: [
      'Integrated WeatherAPI and processed JSON responses for display.',
      'Implemented request handling, input validation, and error handling for invalid city names and failed API requests.',
      'Built a responsive frontend with HTML and Tailwind CSS using Django’s Model-View-Template architecture.',
    ],
    technologies: ['Python', 'Django', 'REST API', 'HTML', 'Tailwind CSS'],
    featured: true,
  },
  {
    slug: 'eco-eat',
    index: '03',
    name: 'Eco-Eat',
    title: 'Waste Food Management Application',
    year: '2024',
    category: 'Cross-platform · Flutter',
    summary:
      'A cross-platform application for tracking food inventory and expiration dates.',
    details: [
      'Developed the application with Flutter and Dart to help users track stored food and its expiration dates.',
      'Presented the product and its monetization strategy at the University of Dubai Business Pitch Competition, where it won first place in 2024.',
    ],
    technologies: ['Flutter', 'Dart'],
    featured: true,
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'Dart', 'JavaScript', 'HTML', 'CSS', 'MATLAB'] },
  { group: 'Frameworks & tools', items: ['Django', 'Flutter', 'Tailwind CSS', 'REST APIs', 'Git', 'GitHub'] },
  { group: 'Also', items: ['MATLAB App Designer', 'JSON', 'VS Code'] },
];

export const experience = [
  {
    role: 'Vice President',
    organization: 'University of Dubai, Ethiopian Club',
    period: '2025–2026',
    details: [
      'Managed logistics for cultural events serving more than 50 attendees.',
      'Reviewed academic progress for 30+ Ethiopian students and advocated for study-plan improvements.',
    ],
  },
  {
    role: 'Event Volunteer / IT Assistant',
    organization: 'IEEE events and NASA App Challenge',
    period: '2024–2026',
    details: [
      'Checked and troubleshot event equipment to support presentations at an IEEE conference attended by 200+ people.',
      'Supported guest reception and registration at the IEEE WIE Leadership Summit and contributed to the NASA App Challenge media team.',
    ],
  },
];

export const achievements = [
  'Second place — The Agentic Tax Hackathon, Emirates Institute of Finance (2026)',
  'Second place — Amazon Experience Hackathon, Khalifa University (2026)',
  'First place — University of Dubai Business Pitch Competition (2024)',
  'Third place — Annual Digital Transformation Hackathon, Zayed University (2024)',
  'Sheikh Mohammed Bin Zayed Academic Excellence Scholarship (2023)',
];
