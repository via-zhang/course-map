// The courses on the map, oldest first
import type { Course } from "./types.ts";

export const courses: Course[] = [
  // Summer 2023
  {
    id: "world-and-big-data",
    code: "GIS2114",
    name: "The World & Big Data",
    terms: ["2023-summer"],
    status: "completed",
    lines: ["gis"],
    description:
      "Geospatial concepts and real-world uses of spatial data, from smart cities to disaster response",
    related: ["foundations-of-gis"],
    position: { slot: 0, row: 0 },
  },
  {
    id: "physical-geography",
    code: "GEO2200",
    name: "Physical Geography and Lab",
    shortName: "Physical Geography",
    terms: ["2023-summer"],
    status: "completed",
    lines: ["environment"],
    description:
      "Development and distribution of landforms, climates, minerals, soils, and water resources",
    related: ["intro-to-weather"],
    position: { slot: 0, row: 1 },
  },

  // Fall 2023
  {
    id: "quantitative-analysis",
    code: "GEO3162C",
    name: "Introduction to Quantitative Analysis for Geographers",
    shortName: "Quantitative Analysis",
    terms: ["2023-fall"],
    status: "completed",
    lines: ["environment", "math"],
    description:
      "Statistics and hypothesis testing with geospatial data in JMP Pro and GeoDa",
    related: ["regression-analysis", "data-in-natural-sciences"],
    position: { slot: 1, row: 2 },
  },
  {
    id: "programming-1",
    code: "COP3502C",
    name: "Programming Fundamentals 1",
    terms: ["2023-fall"],
    status: "completed",
    lines: ["programming"],
    description:
      "Foundations of coding in Python, including object-oriented programming, abstraction, modularity, and debugging",
    related: ["programming-2", "computational-math"],
    position: { slot: 1, row: 4 },
  },
  {
    id: "computational-math",
    code: "MAD2502",
    name: "Introduction to Computational Math",
    shortName: "Computational Math",
    terms: ["2023-fall"],
    status: "completed",
    lines: ["math", "programming"],
    description:
      "Turning math ideas into Python code, across number theory, linear algebra, probability, and more",
    related: ["computational-linear-algebra"],
    position: { slot: 2, row: 3 },
  },

  // Spring 2024
  {
    id: "geography-of-latin-america",
    code: "GEA3405",
    name: "Geography of Latin America",
    terms: ["2024-spring"],
    status: "completed",
    lines: ["environment"],
    position: { slot: 3, row: 1 },
  },
  {
    id: "programming-2",
    code: "COP3503C",
    name: "Programming Fundamentals 2",
    terms: ["2024-spring"],
    status: "completed",
    lines: ["programming"],
    description:
      "Object-oriented programming in C++, including memory-efficient data structures, sorting algorithms, and software engineering foundations",
    related: ["data-structures-and-algorithms"],
    position: { slot: 3, row: 4 },
  },
  {
    id: "ifas-internship",
    code: "IDS4940",
    name: "Internship: UF/IFAS Extension",
    terms: ["2024-spring"],
    status: "completed",
    lines: ["environment", "gis"],
    description:
      "Internship with UF/IFAS Extension through the Active Learning Program; cleaned well survey data in Excel, built an ArcGIS dashboard of well water quality, and contributed to a literature review on climate-smart agriculture",
    related: ["geography-internship", "supervised-research"],
    position: { slot: 4, row: 1 },
  },

  // Fall 2024
  {
    id: "computational-linear-algebra",
    code: "MAS3114",
    name: "Computational Linear Algebra",
    terms: ["2024-fall"],
    status: "completed",
    lines: ["math"],
    description:
      "Linear equations, matrices, vector spaces, and eigenvalues, solved in MATLAB",
    related: ["linear-algebra-for-data-science"],
    position: { slot: 5, row: 3 },
  },
  {
    id: "discrete-structures",
    code: "COT3100",
    name: "Applications of Discrete Structures",
    shortName: "Discrete Structures",
    terms: ["2024-fall"],
    status: "completed",
    lines: ["programming"],
    related: ["data-structures-and-algorithms"],
    position: { slot: 5, row: 4 },
  },
  {
    id: "radar-and-satellite-meteorology",
    code: "GEO6938",
    name: "Radar & Satellite Meteorology",
    terms: ["2024-fall"],
    status: "completed",
    lines: ["gis", "ai"],
    description:
      "Graduate course processing radar and satellite data with machine learning in MATLAB",
    related: ["intro-to-weather", "soil-moisture-study"],
    position: { slot: 6, row: 0 },
  },
  {
    id: "programming-with-data-in-r",
    code: "STA3100",
    name: "Programming With Data in R",
    terms: ["2024-fall"],
    status: "completed",
    lines: ["math", "programming"],
    description:
      "Importing, cleaning, modeling, and graphing data in R for reproducible analyses",
    related: ["regression-analysis", "data-in-natural-sciences"],
    position: { slot: 6, row: 3 },
  },
  {
    id: "geophysical-exploration-cryosphere",
    code: "GLY4930",
    name: "Geophysical Exploration of the Cryosphere",
    shortName: "Exploration of the Cryosphere",
    terms: ["2024-fall"],
    status: "completed",
    lines: ["environment", "math"],
    description:
      "Research course using Python and Markov chain Monte Carlo gravity inversions to map the seafloor beneath Antarctic ice shelves",
    links: [
      {
        label: "Poster and code",
        url: "https://github.com/via-zhang/map-cryo",
      },
    ],
    position: { slot: 7, row: 2 },
  },

  // Spring 2025
  {
    id: "intro-to-weather",
    code: "MET1010",
    name: "Introduction to Weather",
    terms: ["2025-spring"],
    status: "completed",
    lines: ["environment"],
    position: { slot: 8, row: 2 },
  },
  {
    id: "intro-to-probability",
    code: "STA4321",
    name: "Introduction to Probability",
    terms: ["2025-spring"],
    status: "completed",
    lines: ["math"],
    related: ["statistics-theory"],
    position: { slot: 8, row: 3 },
  },
  {
    id: "data-structures-and-algorithms",
    code: "COP3530",
    name: "Data Structures and Algorithms",
    terms: ["2025-spring"],
    status: "completed",
    lines: ["programming"],
    description:
      "Algorithm design, sorting and searching, and data structures such as arrays, stacks, and queues",
    related: ["database-systems"],
    position: { slot: 8, row: 4 },
  },
  {
    id: "medical-geography",
    code: "GEO6451",
    name: "Medical Geography",
    terms: ["2025-spring"],
    status: "completed",
    lines: ["environment", "gis"],
    description:
      "Graduate course on geospatial methods in health; reviewed research on waste, pollution, and mosquito-borne disease risk",
    related: ["gis-for-disease-ecology"],
    position: { slot: 9, row: 2 },
  },
  {
    id: "regression-analysis",
    code: "STA4210",
    name: "Regression Analysis",
    terms: ["2025-spring"],
    status: "completed",
    lines: ["math"],
    description:
      "Linear and nonlinear regression models in R, with diagnostics and variable selection",
    related: ["statistical-learning"],
    position: { slot: 9, row: 3 },
  },
  {
    id: "soil-moisture-study",
    code: "CIS4905",
    name: "Individual Study in Computer Science",
    shortName: "Individual Study",
    terms: ["2025-spring"],
    status: "completed",
    lines: ["gis", "programming"],
    description:
      "Automated processing of synthetic aperture radar (SAR) data in Python to estimate soil moisture, for Terraview",
    related: ["digital-image-processing", "gis-programming"],
    position: { slot: 10, row: 3 },
  },

  // Summer 2025
  {
    id: "foundations-of-gis",
    code: "GIS3043",
    name: "Foundations of GIS",
    terms: ["2025-summer"],
    status: "completed",
    lines: ["gis"],
    description:
      "Identifying, analyzing, and visualizing spatial data across GIS applications",
    related: ["gis-for-disease-ecology", "gis-programming"],
    position: { slot: 11, row: 3 },
  },
  {
    id: "geography-internship",
    code: "GEO4944",
    name: "Geography Internship: trubel&co",
    terms: ["2025-summer"],
    status: "completed",
    lines: ["gis"],
    description:
      "Course credit for serving as a Geospatial Data Intern at trubel&co, a nonprofit that trains young professionals to apply GIS to environmental issues in their communities",
    position: { slot: 12, row: 3 },
  },

  // Fall 2025
  {
    id: "linear-algebra-for-data-science",
    code: "MAS4115",
    name: "Linear Algebra for Data Science",
    terms: ["2025-fall"],
    status: "completed",
    lines: ["ai", "math"],
    description:
      "Linear algebra for large datasets and machine learning in Python, from k-means clustering and SVD to gradient descent and neural networks",
    related: ["statistical-learning"],
    position: { slot: 13, row: 0 },
  },
  {
    id: "digital-image-processing",
    code: "GIS4037",
    name: "Digital Image Processing",
    terms: ["2025-fall"],
    status: "completed",
    lines: ["gis"],
    description:
      "Processed Sentinel-2 imagery and LiDAR data in Google Earth Engine and ArcGIS Pro",
    related: ["advanced-remote-sensing"],
    position: { slot: 13, row: 3 },
  },
  {
    id: "gis-for-disease-ecology",
    code: "GIS4424C",
    name: "Applications in GIS for Disease Ecology and Zoonotics",
    shortName: "GIS for Disease Ecology",
    terms: ["2025-fall"],
    status: "completed",
    lines: ["environment", "gis"],
    description:
      "Applied spatial statistics and ecological models in ArcGIS to field data on diseases shared by animals and humans",
    related: ["artificial-societies"],
    position: { slot: 14, row: 2 },
  },
  {
    id: "supervised-research",
    code: "AGR4911",
    name: "Supervised Research",
    terms: ["2025-fall", "2026-spring"],
    status: "completed",
    lines: ["gis", "ai"],
    description:
      "Two semesters of mentored research in the Ecosystem Services GeoAI Lab, training deep learning segmentation models in Python to map urban agriculture in Southeast Florida",
    related: ["ai-in-agriculture", "advanced-remote-sensing"],
    position: { slot: 15, row: 1 },
  },
  {
    id: "artificial-societies",
    code: "GEO4938",
    name: "Artificial Societies",
    terms: ["2025-fall"],
    status: "completed",
    lines: ["environment", "programming"],
    description:
      "Agent-based models of human–environment interactions; built a NetLogo model of sea level rise",
    position: { slot: 15, row: 3 },
  },

  // Spring 2026
  {
    id: "statistics-theory",
    code: "STA4322",
    name: "Introduction to Statistics Theory",
    shortName: "Statistics Theory",
    terms: ["2026-spring"],
    status: "completed",
    lines: ["math"],
    related: ["statistical-learning"],
    position: { slot: 16, row: 0 },
  },
  {
    id: "advanced-remote-sensing",
    code: "GEO4938",
    name: "Advanced Remote Sensing",
    terms: ["2026-spring"],
    status: "completed",
    lines: ["gis", "ai"],
    description:
      "Applied machine learning, time series, hyperspectral, LiDAR, and data fusion methods; presented the final project on mapping tree mortality at ForestSAT 2026",
    related: ["geoai-for-conservation"],
    position: { slot: 16, row: 1 },
  },
  {
    id: "database-systems",
    code: "CIS4301",
    name: "Information and Database Systems 1",
    shortName: "Database Systems 1",
    terms: ["2026-spring"],
    status: "completed",
    lines: ["programming"],
    description:
      "Managed and queried databases with SQL and Python; built a command-line database app with another student",
    position: { slot: 16, row: 3 },
  },

  // Fall 2026
  {
    id: "ai-in-agriculture",
    code: "ALS3200C",
    name: "AI in Agriculture and Life Science",
    shortName: "AI in Agriculture",
    terms: ["2026-fall"],
    status: "completed",
    lines: ["ai", "programming"],
    description:
      "Trained neural networks in Python; final project trained a transformer model to predict disease from microbiome data",
    related: ["statistical-learning"],
    position: { slot: 17, row: 2 },
  },
  {
    id: "senior-seminar",
    code: "GEO4930",
    name: "Senior Seminar",
    terms: ["2026-fall"],
    status: "completed",
    lines: ["environment"],
    position: { slot: 17, row: 4 },
  },
  {
    id: "geoai-for-conservation",
    code: "GEO4938",
    name: "GeoAI for Conservation",
    terms: ["2026-fall"],
    status: "completed",
    lines: ["gis", "ai"],
    description:
      "Research course applying GeoAI and remote sensing in a team to study conservation landscapes and protected areas in Africa",
    position: { slot: 18, row: 1 },
  },
  {
    id: "statistical-learning",
    code: "STA4241",
    name: "Statistical Learning in R",
    terms: ["2026-fall"],
    status: "completed",
    lines: ["ai", "math"],
    description:
      "Regression, classification, resampling, tree-based methods, support vector machines, and neural networks in R",
    position: { slot: 19, row: 0 },
  },
  {
    id: "data-in-natural-sciences",
    code: "GLY4930",
    name: "Data and Analysis in Natural Sciences",
    shortName: "Data in Natural Sciences",
    terms: ["2026-fall"],
    status: "completed",
    lines: ["environment", "math"],
    description:
      "Statistical methods in R, applied to datasets from global earthquakes to carbon emissions and GDP",
    position: { slot: 20, row: 1 },
  },

  // Spring 2027
  {
    id: "geoai",
    code: "GIS4123C",
    name: "GeoAI – Geographic Artificial Intelligence",
    shortName: "GeoAI",
    terms: ["2027-spring"],
    status: "planned",
    lines: ["gis", "ai"],
    description:
      "AI methods for geospatial problems in natural and human environments, including image classification, object detection, scene segmentation, simulation, and geo-enrichment",
    related: ["geoai-for-conservation", "advanced-remote-sensing"],
    position: { slot: 21, row: 1 },
  },
  {
    id: "statistical-computing",
    code: "STA4273",
    name: "Statistical Computing in R",
    terms: ["2027-spring"],
    status: "planned",
    lines: ["math", "programming"],
    description:
      "Computational statistics in R, including Monte Carlo inference, bootstrap, permutation tests, and Markov chain Monte Carlo (MCMC) methods",
    related: [
      "programming-with-data-in-r",
      "statistical-learning",
      "geophysical-exploration-cryosphere",
    ],
    position: { slot: 21, row: 2 },
  },
  {
    id: "gis-programming",
    code: "GIS4102C",
    name: "GIS Programming",
    terms: ["2027-spring"],
    status: "planned",
    lines: ["gis", "programming"],
    description:
      "Programming for geospatial processing, applications, and modeling in the ArcGIS environment",
    related: ["programming-1"],
    position: { slot: 22, row: 2 },
  },
];
