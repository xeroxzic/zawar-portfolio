export const profile = {
  name: "Zawar Naqvi",
  title: "Senior Full-Stack Engineer & Technical Lead",
  location: "Gujranwala, Pakistan",
  stack: ["React / Next.js", "Node.js", "WordPress", "AWS"],
  summary:
    "I build customer-facing web products, connect them to the services they depend on, and lead delivery through QA, release, and support.",
} as const;

export const publicProfiles: readonly { label: string; url: string }[] = [
  { label: "GitHub", url: "https://github.com/xeroxzic" },
];

export type CaseStudy = {
  slug: string;
  company: string;
  title: string;
  description: string;
  role: string;
  stack: readonly string[];
  panel: {
    label: string;
    steps: readonly string[];
  };
  sections: readonly {
    heading: string;
    body: string;
  }[];
};

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "airportr",
    company: "Airportr",
    title: "Booking journeys across partner sites",
    description:
      "WordPress development, REST integrations, and release QA for customer-facing booking entry points.",
    role: "Senior WordPress Developer / Team Lead",
    stack: ["WordPress", "PHP", "REST APIs", "Technical SEO"],
    panel: { label: "Booking journey", steps: ["Partner page", "Redirect", "Booking flow"] },
    sections: [
      {
        heading: "The problem",
        body: "Customers enter Airportr’s booking journey through the main site and partner landing pages, including pages in different languages. A change to the booking flow needs to send customers to the intended destination from each of those entry points.",
      },
      {
        heading: "My role",
        body: "I maintained production WordPress features, built and integrated REST APIs, and worked on routing between booking flows. My work also covered partner and multilingual pages, where routing and technical SEO needed to be considered together.",
      },
      {
        heading: "How I delivered",
        body: "I traced redirects from the entry page through to the booking destination. I coordinated with QA on release validation across the affected paths and corrected defects found during testing.",
      },
      {
        heading: "What shipped",
        body: "Customer-facing WordPress changes covering booking redirects, web integrations, and updates to partner and multilingual pages.",
      },
    ],
  },
  {
    slug: "street-wallet",
    company: "Street Wallet",
    title: "Web integrations and cloud delivery",
    description:
      "Full-stack application work spanning Wix and Velo, JSON APIs, Node.js, and AWS.",
    role: "Full-Stack Developer / AWS Specialist",
    stack: ["Wix / Velo", "Node.js", "JSON APIs", "AWS"],
    panel: { label: "Integration workflow", steps: ["Web interface", "API", "Cloud service"] },
    sections: [
      {
        heading: "The problem",
        body: "A customer-facing feature can depend on several layers of a product, including the interface, an API, and the deployed service. When a request fails or data arrives in an unexpected shape, finding the source matters as much as fixing what the user sees.",
      },
      {
        heading: "My role",
        body: "I worked across Wix and Velo frontend and backend features, REST integrations and JSON data, and Node.js application development. I also supported application hosting and cloud infrastructure on AWS.",
      },
      {
        heading: "How I delivered",
        body: "I investigated issues across the interface, backend, and AWS environment. I checked the request and response at the API boundary and traced problems to the layer where they originated.",
      },
      {
        heading: "What shipped",
        body: "My contributions included Wix and Velo features and application integration work, alongside support for services deployed on AWS.",
      },
    ],
  },
];

export const approach = [
  {
    name: "Scope and architecture",
    description: "Map the customer journey, define the release scope, and work through API and data requirements.",
  },
  {
    name: "Build and integrate",
    description: "Develop the interface and backend together, with clear contracts for the services they depend on.",
  },
  {
    name: "Validate and release",
    description: "Coordinate QA, check the paths customers use, and resolve issues before and after rollout.",
  },
  {
    name: "Support and hand over",
    description: "Document setup and deployment, and make it easier for the next developer to trace a problem.",
  },
] as const;

export const resume = {
  experience: [
    {
      company: "Airportr",
      title: "Senior WordPress Developer / Team Lead",
      bullets: [
        "Developed and maintained production WordPress features across customer-facing booking and partner pages.",
        "Built REST API integrations and implemented booking redirects and technical SEO changes across multilingual pages.",
        "Coordinated QA and resolved defects during release validation.",
      ],
    },
    {
      company: "Street Wallet",
      title: "Full-Stack Developer / AWS Specialist",
      bullets: [
        "Developed Wix and Velo features and worked with JSON APIs across frontend and backend workflows.",
        "Contributed to Node.js, Meteor, and React Native development and supported AWS infrastructure.",
        "Investigated problems across application and infrastructure layers.",
      ],
    },
    {
      company: "Freelance",
      title: "Full-Stack Developer",
      bullets: [
        "Built client websites using custom WordPress themes, plugins, and JavaScript.",
      ],
    },
  ],
  skills: [
    { group: "Frontend", tools: "React, Next.js, React Native, TypeScript, JavaScript" },
    { group: "Backend and data", tools: "Node.js, Express, REST APIs, JSON, PHP, MongoDB, MySQL" },
    { group: "Platforms", tools: "AWS EC2 and S3, WordPress, Wix and Velo" },
    { group: "Delivery", tools: "Git, Jira, QA coordination, technical SEO" },
  ],
  education: {
    degree: "BS Software Engineering",
    school: "Mirpur University of Science and Technology",
    years: "2011–2015",
  },
} as const;
