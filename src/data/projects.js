export const projects = [
  {
    id: "bhusetu",
    title: "BhuSetu",
    subtitle: "GIS-Enabled National Land Acquisition & Management System",
    description:
      "A role-based geospatial platform for managing national land acquisition workflows with interactive parcel polygon mapping and spatially indexed parcel records.",
    highlights: [
      "Implemented 6-role RBAC across land acquisition proposal, verification, and approval workflows.",
      "Built interactive Leaflet polygon mapping for parcel boundary visualization and geospatial inspection.",
      "Configured MongoDB Atlas 2dsphere GeoJSON indexing for spatial parcel storage and queries.",
      "Verified core authorization boundaries with 64 passing proposal-authorization tests.",
    ],
    // Placeholder screenshot path — replace /projects/project1.png with a BhuSetu capture when ready.
    image: "/projects/project1.webp",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Leaflet", "GeoJSON"],
    liveUrl: "https://bhusetu-project.vercel.app/",
    githubUrl: null,
    isPrivateRepo: true,
  },
  {
    id: "househunt",
    title: "HouseHunt",
    subtitle: "Privacy-Focused Residential Rental Management Platform",
    description:
      "A full-stack residential rental discovery and management platform tailored for Tier-2 Indian cities, built with privacy-first user interactions and automated cloud deployment.",
    highlights: [
      "Tailored property discovery, filtering, and rental workflows for Tier-2 Indian cities.",
      "Validated API and backend behavior with a 7-suite Vitest integration test suite.",
      "Integrated Supabase Storage for external property media uploads and delivery.",
      "Configured GitHub Actions keep-alive automation with production hosting on Vercel and Render.",
    ],
    // Placeholder screenshot path — verify /projects/project2.png matches the latest HouseHunt build.
    image: "/projects/project2.webp",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Supabase",
      "Vitest",
    ],
    liveUrl: "https://househunt-project.vercel.app/",
    githubUrl:
      "https://github.com/priyanshu27-git/House-Rent-Management-System",
    isPrivateRepo: false,
  },
];
