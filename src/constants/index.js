export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Projects',
    href: '#projects',
  },
  {
    id: 4,
    name: 'Work',
    href: '#work',
  },
];


export const myProjects = [
  {
    title: 'bloGlob',
    desc: 'A place where tech enthusiasts share articles, tutorials, and insights on the latest trends in web development, programming languages, and software engineering.',
    subdesc:
      '',
    href: 'https://bloglob.onrender.com',
    texture: '/textures/project/p1.mp4',
    logo: '/assets/p1-logo1.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      }
    ],
  },
  {
    title: 'Game Platform',
    desc: 'Game platform that contains a variety of games built using React.js, providing users with an immersive gaming experience directly in their web browsers.',
    subdesc:
      '',
    href: 'https://fun-filled.onrender.com',
    texture: '/textures/project/p2.mp4',
    logo: '/assets/p2-logo2.jpg',
    logoStyle: {
      backgroundColor: '#13202F',
      border: '0.2px solid #17293E',
      boxShadow: '0px 0px 60px 0px #2F6DB54D',
    },
    spotlight: '/assets/spotlight2.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      }
    ],
  },
 
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -6, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'QSC',
    pos: 'Software Engineer',
    duration: '2023 - Present',
    title: "At QSC, I am responsible for developing and maintaining web applications that enhance user experience and streamline business operations. I collaborate with cross-functional teams to deliver high-quality software solutions.",
    icon: '/assets/qsc.png',
    animation: 'victory',
  },
  {
    id: 3,
    name: 'iBuild Building Solutions',
    pos: 'Junior Web Developer - Intern',
    duration: '2022 - 2023',
    title: "At iBuild Building Solutions, I contributed to the development and maintenance of the company's website. I worked on implementing new features, optimizing performance, and ensuring a seamless user experience.",
    icon: '/assets/iBuild.PNG',
    animation: 'salute',
  },
];
