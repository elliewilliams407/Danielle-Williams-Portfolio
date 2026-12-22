/*
  One list of every project and the skills it shows off.
  The "Browse by skill" page (skills.html) is built from this file, so when you
  add a project or a skill, add it here and the page updates itself.

  url  : path from the site root
  area : "Engineering" | "Computer Science" | "Art" | "Experience"
  tags : skill names; must match a key in SKILLS below
*/
const SKILLS = {
  // name:            [group,             Devicon class (or '' for a text-only chip)]
  'Java':             ['Languages & Tools', 'devicon-java-plain'],
  'Python':           ['Languages & Tools', 'devicon-python-plain'],
  'SQL':              ['Languages & Tools', ''],
  'Processing':       ['Languages & Tools', 'devicon-processing-plain'],
  'HTML/CSS/JavaScript': ['Languages & Tools', 'devicon-javascript-plain'],
  'Git & GitHub':     ['Languages & Tools', 'devicon-github-original'],
  'Streamlit':        ['Languages & Tools', 'devicon-streamlit-plain'],
  'Arduino':          ['Languages & Tools', 'devicon-arduino-plain'],
  'AutoCAD':          ['Languages & Tools', ''],
  'Photoshop':        ['Languages & Tools', 'devicon-photoshop-plain'],
  'Illustrator':      ['Languages & Tools', 'devicon-illustrator-plain'],

  'Database Design':  ['Concepts', ''],
  'REST APIs':        ['Concepts', ''],
  'Machine Learning': ['Concepts', ''],
  'Data Analysis':    ['Concepts', ''],
  'Object-Oriented Design': ['Concepts', ''],
  'Creative Coding':  ['Concepts', ''],
  'Image Processing': ['Concepts', ''],
  'Motion Tracking':  ['Concepts', ''],

  'Engineering Design Process': ['Engineering', ''],
  'Prototyping':      ['Engineering', ''],
  'Laser Cutting':    ['Engineering', ''],
  'Experimental Design': ['Engineering', ''],
  'Materials Testing': ['Engineering', ''],
  'Technical Writing': ['Engineering', ''],
  'Environmental Compliance': ['Engineering', ''],
  'Energy Engineering': ['Engineering', ''],

  'Traditional Media': ['Art & Design', ''],
  'Screen Printing':  ['Art & Design', ''],
  'Visual Storytelling': ['Art & Design', ''],

  'Teamwork':         ['Ways of Working', ''],
};

const PROJECTS = [
  // ---- Computer Science ----
  { title: 'Color Quandary', area: 'Computer Science', url: 'projects/ComputerScience/project0/details.html',
    blurb: 'A motion-tracked color competition played on the LED facade of the Ars Electronica Center in Linz, Austria.',
    tags: ['Creative Coding', 'Motion Tracking', 'Teamwork'] },
  { title: 'NomNetwork Project', area: 'Computer Science', url: 'projects/ComputerScience/project1/details.html',
    blurb: 'A full-stack app pairing a relational database and REST API with a Streamlit front end.',
    tags: ['SQL', 'Python', 'Java', 'Streamlit', 'Database Design', 'REST APIs', 'Teamwork'] },
  { title: 'Concentration Game', area: 'Computer Science', url: 'projects/ComputerScience/project2/details.html',
    blurb: 'A card-matching memory game in Java with difficulty modes.',
    tags: ['Java', 'Object-Oriented Design'] },
  { title: 'Drawing Machine', area: 'Computer Science', url: 'projects/ComputerScience/project3/details.html',
    blurb: 'Generative art where the computer alters what you draw.',
    tags: ['Processing', 'Python', 'Creative Coding'] },
  { title: 'Creating Your Own Pixel', area: 'Computer Science', url: 'projects/ComputerScience/project4/details.html',
    blurb: 'An image-mosaic generator that rebuilds a picture out of smaller photos.',
    tags: ['Processing', 'Python', 'Creative Coding', 'Image Processing'] },
  { title: 'This Portfolio', area: 'Computer Science', url: 'index.html',
    blurb: 'Designed and built from scratch, hosted on GitHub Pages.',
    tags: ['HTML/CSS/JavaScript', 'Git & GitHub'] },

  // ---- Engineering ----
  { title: 'Create Your Creature', area: 'Engineering', url: 'projects/Engineering/project0/details.html',
    blurb: "A hands-on exhibit game for the Boston Children's Museum, voted best exhibit game by museum staff.",
    tags: ['AutoCAD', 'Arduino', 'Laser Cutting', 'Engineering Design Process', 'Prototyping', 'Teamwork'] },
  { title: 'Tennis vs. Running Shoe Traction', area: 'Engineering', url: 'projects/Engineering/project1/details.html',
    blurb: 'A 24-trial friction experiment comparing shoe traction on track and tennis court surfaces.',
    tags: ['Experimental Design', 'Materials Testing', 'Data Analysis', 'Technical Writing', 'Teamwork'] },

  // ---- Art ----
  { title: 'Wonders of the World Project', area: 'Art', url: 'projects/Art/project0/project0_details.html',
    blurb: 'Nine wonders, nine different mediums, mapped around the globe.',
    tags: ['Traditional Media'] },
  { title: 'The Struggles of Re-Entry Graphic Novel', area: 'Art', url: 'projects/Art/project1/novel.pdf',
    blurb: 'A mixed-media graphic novel about re-entry after incarceration.',
    tags: ['Visual Storytelling', 'Traditional Media'] },
  { title: 'Austria Textile Project', area: 'Art', url: 'projects/Art/project3/project3_details.html',
    blurb: 'A screen-printed pattern design made while studying abroad in Vienna.',
    tags: ['Illustrator', 'Photoshop', 'Screen Printing'] },

  // ---- Experience ----
  { title: 'Wood Mackenzie: Power & Renewables Co-Op', area: 'Experience', url: 'experience/WoodMac/woodmac_details.html',
    blurb: 'Anomaly detection research, ML model monitoring, and SQL data linking for power-market analytics.',
    tags: ['Machine Learning', 'SQL', 'Data Analysis'] },
  { title: 'UniFirst: Environmental Compliance Co-Op', area: 'Experience', url: 'experience/UniFirst/unifirst_details.html',
    blurb: 'Centralized compliance tracking for 260+ locations and wastewater reporting.',
    tags: ['Environmental Compliance', 'Data Analysis', 'Technical Writing'] },
  { title: 'NuWave: Energy Engineer Co-Op', area: 'Experience', url: 'experience/NuWave/nuwave_details.html',
    blurb: 'An eight-month energy engineering Co-Op.',
    tags: ['Energy Engineering'] },
];
