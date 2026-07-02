import html from '../assets/html.png';
import CSS from '../assets/css.png';
import Javascript from '../assets/javascript.png';
import react from '../assets/react.png';
import tailwind from '../assets/tailwind.png';
import git from '../assets/projects/git.png';
import implevision_logo from '../assets/implevision_logo.jpg';
import nextjs from '../assets/nextjs.png';
import { instagram,linkedin,whatsapp } from '../assets/projects/index';
import { FaInstagram, FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa';

// const mysql      = 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg';
const typescript = 'https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg';


export const skills = [
    {
        image:html,
        title:'HTML'
    },
    {
        image:CSS,
        title:'CSS'
    },
    {
        image:Javascript,
        title:'Javascript'
    },
    {
        image:react,
        title:'React'
    },
    {
        image:nextjs,
        title:'Next.js'
    },
    {
        image:tailwind,
        title:'Tailwind'
    },
    {
        image:git,
        title:'Git'
    },
    {
        image:typescript,
        title:'TypeScript'
    },
]

export const navlinks=[
    {
        name:'About',
        to:'about'
    },
    {
        name:'Work',
        to:'experience'
    },
    {
        name:'Skills',
        to:'skills'
    },
    {
        name:'Projects',
        to:'work'
    },
    {
        name:'Contact',
        to:'contact'
    }
]

export const experiences = [
  {
    title: "Software Developer",
    company_name: "Implevision Technologies",
    icon: implevision_logo,
    icon_width: "50px",
    iconBg: "#E6DEDD",
    date: `June 2021 - ${new Date().getFullYear()} (present)`,
    points: [
      "Designing, developing, and maintaining scalable web applications using React.js and modern JavaScript/TypeScript frameworks.",
      "Collaborating closely with UI/UX designers and frontend developers to deliver high-quality user experiences.",
      "Optimizing application performance and ensuring responsive design across various devices and platforms.",
      "Participating in code reviews, debugging, and continuous integration to ensure code quality and maintainability.",
    ],
  },
];

export const socialMedia = [
    {
      name:'Linkedin',
      icon:linkedin,
      svgIcon:<FaLinkedin size={30}/>,
      link:'https://www.linkedin.com/in/parth-patel-8b3807a2/'
    },
    {
      name:'Instagram',
      icon:instagram,
      svgIcon:<FaInstagram size={30}/>,
      link:'https://www.instagram.com/__patel.parth__/'
    },
    // {
    //   name:'Twitter',
    //   icon:twitter,
    //   svgIcon:<FaTwitter size={30}/>,
    //   link:'https://www.twitter.com/sktaukir04/'
    // },
    {
      name:'Whatsapp',
      icon:whatsapp,
      svgIcon:<FaWhatsapp size={30}/>,
      link:'https://wa.me/8898916680'
    },
    {
      name:'Github',
      icon:whatsapp,
      svgIcon:<FaGithub size={30}/>,
      link:'https://github.com/parth-106'
    }
    ]

export const data = [
    // {
    //     id: 1,
    //     name: "System Health & Business Analytics Dashboard",
    //     description:
    //         "Built an enterprise-grade analytics dashboard to visualize real-time system health metrics, KPIs, and business intelligence data. Developed robust backend APIs using PHP & Laravel, featuring interactive charts, customizable widgets, and drill-down reporting for data-driven decision making.",
    //     tags: [
    //         { name: "React" },
    //         { name: "TypeScript" },
    //         { name: "PHP" },
    //         { name: "Laravel" },
    //         { name: "Chakra UI" },
    //     ],
    //     gradient: "from-blue-600 via-cyan-500 to-blue-400",
    //     icon: "chart",
    // },
    // {
    //     id: 2,
    //     name: "Background Job Tracking Dashboard",
    //     description:
    //         "Developed a real-time monitoring dashboard to track and manage background jobs, task queues, and scheduled processes. Built scalable backend APIs with PHP & Laravel to handle job lifecycle management, providing live status updates, failure alerts, and retry mechanisms.",
    //     tags: [
    //         { name: "React" },
    //         { name: "TypeScript" },
    //         { name: "PHP" },
    //         { name: "Laravel" },
    //         { name: "Chakra UI" },
    //     ],
    //     gradient: "from-purple-600 via-violet-500 to-indigo-500",
    //     icon: "jobs",
    // },
    {
        id: 1,
        name: "Agent Portal & Core Portal (Odyssey Quotes)",
        description:
            "Developed a large-scale fintech insurance platform focused on end-to-end flood insurance management, including quoting, applications, policy issuance, payments, servicing, endorsements, claims, and renewals",
        // list: [
        //     "Converted Figma UI designs into responsive, pixel-perfect frontend interfaces",
        //     "Integrated frontend applications seamlessly with backend APIs.",
        //     "Contributed to improving client acquisition by 75% through optimized frontend implementation and user experience enhancements.",
        //     "Worked on performance optimization, bug fixing, and responsive design across multiple modules."
        // ],
        tags: [
            { name: "React" },
            { name: "TypeScript" },
            { name: "Redux" },
            { name: "Chakra UI" },
        ],
        gradient: "from-amber-500 via-orange-500 to-yellow-400",
        icon: "jobs",
    },
    // {
    //     id: 4,
    //     name: "e-Signature Configuration",
    //     description:
    //         "Developed a configurable e-signature workflow system allowing enterprises to set up digital signature flows, manage signer roles, and configure signing sequences. Seamlessly integrates with document management systems for end-to-end digital signing.",
    //     tags: [
    //         { name: "React" },
    //         { name: "TypeScript" },
    //         { name: "DocuSign API" },
    //         { name: "Chakra UI" },
    //         { name: "REST API" },
    //     ],
    //     gradient: "from-emerald-500 via-teal-500 to-green-400",
    //     icon: "sign",
    // },
    {
        id: 2,
        name: "Avatar Insurance, InstaQuote & Customer Portal",
        description:
            "Worked on multiple insurance-based web applications focused on customer onboarding, quote generation, and policy management.",
        tags: [
            { name: "React" },
            { name: "JavaScript" },
            { name: "Redux" },
            { name: "Chakra UI" },
        ],
        // list: [
        //     "Translated Figma designs into fully responsive web pages for desktop and mobile platforms.",
        //     "Developed complete frontend modules using HTML, CSS, JavaScript, and Bootstrap 4.",
        //     "Managed API integration and implemented dynamic user interfaces.",
        //     "Developed new features and enhancements based on client requirements.",
        // ],
        gradient: "from-red-600 via-rose-500 to-pink-500",
        icon: "security",
    },
    {
        id: 3,
        name: "Nova Platform",
        description:
            "Developed a large-scale fintech insurance platform focused on end-to-end flood insurance management, including quoting, applications, policy issuance, payments, servicing, endorsements, claims, and renewals.",
        // list: [
        //     "Converted Figma UI designs into responsive, pixel-perfect frontend interfaces.",
        //     "Integrated frontend applications seamlessly with backend APIs.",
        //     "Built reusable and scalable UI components for improved development efficiency.",
        //     "Contributed to improving client acquisition by 75% through optimized frontend implementation and user experience enhancements.",
        //     "Worked on performance optimization, bug fixing, and responsive design across multiple modules."
        // ],
        tags: [
            { name: "React" },
            { name: "WCAG 2.1" },
            { name: "ARIA" },
            { name: "TypeScript" },
        ],
        gradient: "from-violet-600 via-purple-500 to-fuchsia-400",
        icon: "access",
    },
    {
        id: 4,
        name: "Web Accessibility",
        description:
            "Led web accessibility improvements across enterprise applications to meet WCAG 2.1 AA compliance standards. Implemented semantic HTML, ARIA attributes, keyboard navigation, focus management, and screen reader support for fully inclusive user experiences.",
        tags: [
            { name: "React" },
            { name: "WCAG 2.1" },
            { name: "ARIA" },
            { name: "TypeScript" },
        ],
        gradient: "from-emerald-500 via-teal-500 to-green-400",
        icon: "sign",
    },
    {
        id: 5,
        name: "Reformation Using Chakra UI",
        description:
            "Migrated 50+ screens from Bootstrap to Chakra UI and developed reusable, responsive components to improve UI consistency, maintainability, and development speed. Collaborated with designers to transform Figma designs into accessible, production-ready interfaces.",
        tags: [
            { name: "React" },
            { name: "WCAG 2.1" },
            { name: "ARIA" },
            { name: "TypeScript" },
        ],
        gradient: "from-blue-600 via-cyan-500 to-blue-400",
        icon: "chart",
    },
    {
        id: 6,
        name: "Customer & Agent Portal",
        description:
            "Developed a customer self-service portal that allowed policyholders to submit flood damage claims online, helping agents review claims before inspections, reducing manual effort and unnecessary site visits. Built responsive, reusable UI components and collaborated with backend and QA teams to deliver reliable, high-quality features.",
        tags: [
            { name: "React" },
            { name: "WCAG 2.1" },
            { name: "ARIA" },
            { name: "TypeScript" },
        ],
        gradient: "from-purple-600 via-violet-500 to-indigo-500",
        icon: "jobs",
    },
];