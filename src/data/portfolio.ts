export const profile = {
  name: 'Sarah Roy Aricatt',
  role: 'Robotics & AI Graduate',
  tagline: 'Building, testing and improving intelligent systems.',
  summary:
    'B.Tech graduate in Robotics and Artificial Intelligence with professional experience in manual software testing, cybersecurity product validation, debugging and regression testing. Interested in intelligent systems, robotics, testing and technology.',
  email: 'aricattsarah@gmail.com',
  phone: '8590362574',
  github: 'https://github.com/aricattsarah',
  linkedin: 'https://linkedin.com/in/sarah-aricatt-058b24256',
  location: 'Kerala, India',
}

export const skillGroups = [
  { title: 'Software Testing', skills: ['Manual Testing', 'Functional Testing', 'Regression Testing', 'Test Case Design', 'Defect Reporting', 'SDLC', 'STLC', 'Agile'] },
  { title: 'Cybersecurity', skills: ['Security Policy Testing', 'Endpoint Security Testing', 'Exploit Guard', 'Persistence Guard'] },
  { title: 'Programming', skills: ['Python', 'C++'] },
  { title: 'Database', skills: ['SQL', 'Database Validation', 'Data Verification'] },
  { title: 'Tools and Platforms', skills: ['Jira', 'Postman', 'Git', 'Linux', 'Excel'] },
]

export const projects = [
  {
    number: '01',
    title: 'Autonomous Disaster Rescue Robot',
    category: 'Academic project · 2025–26',
    description: 'Developed and tested an autonomous disaster response robot using ROS and Python.',
    objective: 'Support disaster response through an autonomous robotic system.',
    contribution: 'Performed functional and integration testing of GPS, IMU, LiDAR and camera systems.',
    tags: ['ROS', 'Python', 'GPS', 'IMU', 'LiDAR', 'Camera'],
    visual: 'rescue',
  },
  {
    number: '02',
    title: 'SCARA Robotic Arm',
    category: 'Academic project · 2024',
    description: 'Developed and tested a gesture-controlled SCARA robotic arm using computer vision and machine learning.',
    objective: 'Explore gesture-based control for a SCARA robotic arm.',
    contribution: 'Performed functional testing, troubleshooting and validation of robotic arm movements.',
    tags: ['Robotics', 'Computer Vision', 'Machine Learning', 'Testing'],
    visual: 'arm',
  },
]

export const experience = [
  {
    company: 'Algomox Pvt. Ltd.',
    role: 'Cyber Security Product System Engineer',
    period: 'July – August',
    location: 'Bangalore, India',
    points: [
      'Performed manual testing and validation of a cybersecurity endpoint protection product.',
      'Designed and executed security test scenarios for Exploit Guard and Persistence Guard.',
      'Identified and reported defects; performed regression testing.',
      'Collaborated with developers to reproduce issues and validate fixes.',
    ],
  },
  {
    company: 'Innov Polymers',
    role: 'Machine Learning Intern',
    period: 'July 2025',
    location: 'Remote',
    metric: { value: '94%', label: 'classification accuracy', detail: '1,500+ food items' },
    points: [
      'Developed and validated food recognition models.',
      'Verified data, debugged workflows and evaluated model performance.',
    ],
  },
  {
    company: 'KELTRON',
    role: 'Data Science & Machine Learning Intern',
    period: 'June 2025',
    location: 'Thrissur, Kerala',
    metric: { value: '92%', label: 'prediction accuracy' },
    points: [
      'Built Logistic Regression classification models.',
      'Performed data preprocessing and validation, and optimized machine learning pipelines.',
    ],
  },
]

export const education = {
  institution: 'Rajiv Gandhi Institute of Technology (RIT), Kottayam',
  qualification: 'B.Tech in Robotics and Artificial Intelligence',
  period: '2022 – 2026',
  location: 'Kottayam, Kerala',
}
