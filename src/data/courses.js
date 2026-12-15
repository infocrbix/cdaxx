import UiUx from "../assets/course/UiUx.jpg";
import AiMl from "../assets/course/AiMll.png";
import java from "../assets/course/JAVA.png";
import python from "../assets/course/PYTHON.png";
import flutter from "../assets/course/FLUTTER.png";
import SQL from "../assets/course/SQL.png";
import ReactLogo from "../assets/course/REACT.png";

// ---------------------------------------------------------------
// COURSE DATA — edit here and every page updates.
// `duration` and `fee` are left empty on purpose: fill in the real
// values and they will appear on the cards, detail pages and the
// comparison table. Empty values show "Contact us".
// ---------------------------------------------------------------
const FORMAT = "Structured lessons in the CDAXX app";

export const courses = [
  {
    slug: "ui-ux-design",
    name: "UI / UX Design",
    category: "Design",
    logo: UiUx,
    tagline: "Design apps and websites people enjoy using.",
    level: "Beginner to advanced",
    duration: "",
    fee: "",
    format: FORMAT,
    tools: ["Figma", "Wireframing", "Prototyping"],
    learn: [
      "Apply layout, colour and typography to real screens",
      "Research users and turn findings into flows",
      "Build wireframes and clickable prototypes in Figma",
      "Test designs and prepare them for developers",
    ],
    modules: [
      { title: "Design foundations", topics: ["Visual design principles", "Colour and typography", "Layout and grids"] },
      { title: "User research", topics: ["Personas", "User journeys", "Interviews and surveys"] },
      { title: "Wireframes and flows", topics: ["Information architecture", "Low-fidelity wireframes", "User flows"] },
      { title: "Figma and prototyping", topics: ["Components and auto layout", "Design systems basics", "Interactive prototypes"] },
      { title: "Testing and handoff", topics: ["Usability testing", "Accessibility basics", "Developer handoff"] },
      { title: "Portfolio project", topics: ["End-to-end case study", "Presenting your work"] },
    ],
    whoFor: "Beginners, students and career switchers who want to start in product design.",
  },
  {
    slug: "ai-ml",
    name: "AI / ML",
    category: "Data & AI",
    logo: AiMl,
    tagline: "Learn to build and evaluate machine learning models.",
    level: "Intermediate (Python basics helpful)",
    duration: "",
    fee: "",
    format: FORMAT,
    tools: ["Python", "NumPy", "pandas", "scikit-learn"],
    learn: [
      "Prepare and explore data with NumPy and pandas",
      "Train regression and classification models",
      "Evaluate and improve model performance",
      "Understand the basics of neural networks",
    ],
    modules: [
      { title: "Python and maths refresher", topics: ["Python essentials", "Statistics basics", "Linear algebra basics"] },
      { title: "Working with data", topics: ["NumPy arrays", "pandas DataFrames", "Cleaning and visualising data"] },
      { title: "Supervised learning", topics: ["Linear and logistic regression", "Decision trees", "Train and test splits"] },
      { title: "Unsupervised learning", topics: ["Clustering", "Dimensionality reduction"] },
      { title: "Evaluation and tuning", topics: ["Metrics", "Cross-validation", "Avoiding overfitting"] },
      { title: "Neural network basics", topics: ["Neurons and layers", "Training intuition"] },
      { title: "Capstone project", topics: ["Pick a dataset", "Build, evaluate and present a model"] },
    ],
    whoFor: "Learners with some Python who want a practical start in data and AI.",
  },
  {
    slug: "java",
    name: "Java Programming",
    category: "Programming",
    logo: java,
    tagline: "Build a strong base in object-oriented programming with Java.",
    level: "Beginner to advanced",
    duration: "",
    fee: "",
    format: FORMAT,
    tools: ["Java", "JDBC", "Spring Boot (intro)"],
    learn: [
      "Write clean object-oriented Java",
      "Use collections, generics and exceptions confidently",
      "Connect Java programs to databases",
      "Get started with Spring Boot",
    ],
    modules: [
      { title: "Java fundamentals", topics: ["Syntax and data types", "Control flow", "Methods and arrays"] },
      { title: "Object-oriented programming", topics: ["Classes and objects", "Inheritance and polymorphism", "Interfaces"] },
      { title: "Collections and generics", topics: ["List, Set and Map", "Generics", "Streams intro"] },
      { title: "Exceptions and file handling", topics: ["Try/catch", "Custom exceptions", "Reading and writing files"] },
      { title: "Multithreading", topics: ["Threads", "Synchronisation basics"] },
      { title: "Databases and Spring Boot", topics: ["JDBC", "REST API intro with Spring Boot"] },
      { title: "Project", topics: ["Plan, build and present a Java application"] },
    ],
    whoFor: "Beginners and students aiming for backend or software engineering roles.",
  },
  {
    slug: "python",
    name: "Python Programming",
    category: "Programming",
    logo: python,
    tagline: "Learn Python for automation, data work and app development.",
    level: "Beginner to advanced",
    duration: "",
    fee: "",
    format: FORMAT,
    tools: ["Python", "pandas", "Requests"],
    learn: [
      "Write readable Python from scratch",
      "Work with files, data structures and modules",
      "Automate everyday tasks with scripts",
      "Call web APIs and process the results",
    ],
    modules: [
      { title: "Python basics", topics: ["Variables and types", "Conditions and loops", "Input and output"] },
      { title: "Data structures", topics: ["Lists, tuples, dicts, sets", "Comprehensions"] },
      { title: "Functions and modules", topics: ["Defining functions", "Imports and packages", "Virtual environments"] },
      { title: "Object-oriented Python", topics: ["Classes", "Inheritance", "Dunder methods"] },
      { title: "Files and errors", topics: ["Reading and writing files", "Exceptions", "Working with CSV and JSON"] },
      { title: "Libraries and automation", topics: ["Requests and APIs", "pandas intro", "Automation scripts"] },
      { title: "Project", topics: ["Build and present a real-world script or app"] },
    ],
    whoFor: "Anyone starting to code, and professionals who want to automate their work.",
  },
  {
    slug: "flutter",
    name: "Flutter",
    category: "Web & App",
    logo: flutter,
    tagline: "Build Android and iOS apps from a single codebase.",
    level: "Beginner to advanced",
    duration: "",
    fee: "",
    format: FORMAT,
    tools: ["Flutter", "Dart", "Firebase"],
    learn: [
      "Write Dart and build responsive Flutter layouts",
      "Manage app state and navigation",
      "Connect apps to REST APIs and Firebase",
      "Prepare an app for release",
    ],
    modules: [
      { title: "Dart essentials", topics: ["Syntax and types", "OOP in Dart", "Async and futures"] },
      { title: "Widgets and layouts", topics: ["Stateless and stateful widgets", "Rows, columns and lists", "Responsive design"] },
      { title: "Navigation and forms", topics: ["Routing", "Forms and validation", "Themes"] },
      { title: "State management", topics: ["setState", "Provider basics"] },
      { title: "Networking and data", topics: ["REST APIs", "JSON parsing", "Local storage"] },
      { title: "Firebase", topics: ["Authentication", "Cloud database"] },
      { title: "Release and project", topics: ["App build and release basics", "Capstone app"] },
    ],
    whoFor: "Learners who want to ship mobile apps without learning two separate stacks.",
  },
  {
    slug: "sql",
    name: "SQL",
    category: "Data & AI",
    logo: SQL,
    tagline: "Query, analyse and manage data in relational databases.",
    level: "Beginner to advanced",
    duration: "",
    fee: "",
    format: FORMAT,
    tools: ["SQL", "Relational databases"],
    learn: [
      "Write queries to filter, sort and summarise data",
      "Combine tables with joins",
      "Design simple, well-structured tables",
      "Use subqueries and CTEs for analysis",
    ],
    modules: [
      { title: "Relational basics", topics: ["Tables, keys and relationships", "Data types"] },
      { title: "Querying data", topics: ["SELECT and WHERE", "Sorting and limiting", "Pattern matching"] },
      { title: "Joins", topics: ["Inner and outer joins", "Self joins"] },
      { title: "Aggregation", topics: ["GROUP BY and HAVING", "Aggregate functions"] },
      { title: "Advanced queries", topics: ["Subqueries", "CTEs", "Window functions intro"] },
      { title: "Designing and changing data", topics: ["CREATE, INSERT, UPDATE, DELETE", "Constraints", "Indexes"] },
      { title: "Project", topics: ["Analyse a dataset and present findings"] },
    ],
    whoFor: "Beginners, analysts and developers who work with data every day.",
  },
  {
    slug: "react",
    name: "React",
    category: "Web & App",
    logo: ReactLogo,
    tagline: "Build fast, modern web apps with React.",
    level: "Intermediate (HTML, CSS and JavaScript basics helpful)",
    duration: "",
    fee: "",
    format: FORMAT,
    tools: ["React", "JavaScript", "React Router"],
    learn: [
      "Build reusable components with props and state",
      "Use hooks to manage logic and side effects",
      "Add routing, forms and API calls",
      "Deploy a React app to the web",
    ],
    modules: [
      { title: "JavaScript refresher", topics: ["ES6 essentials", "Async and fetch", "Modules"] },
      { title: "Components and props", topics: ["JSX", "Component structure", "Lists and conditional rendering"] },
      { title: "State and hooks", topics: ["useState and useEffect", "useRef and useMemo", "Custom hooks"] },
      { title: "Routing", topics: ["React Router", "Dynamic routes"] },
      { title: "Forms and APIs", topics: ["Controlled forms", "Fetching data", "Loading and error states"] },
      { title: "Styling and state sharing", topics: ["Tailwind or CSS", "Context API"] },
      { title: "Deploy and project", topics: ["Build and deploy", "Capstone web app"] },
    ],
    whoFor: "Learners with basic web skills who want to build modern front-end apps.",
  },
];

export const categories = ["All", ...Array.from(new Set(courses.map((c) => c.category)))];

export const getCourse = (slug) => courses.find((c) => c.slug === slug);

// Combo packages — these are SAMPLES. Edit or remove to match what you offer.
// `price` empty => "Contact us".
export const packages = [
  {
    name: "Web and App Developer",
    courses: ["react", "flutter"],
    price: "",
    includes: ["Both courses with projects", "Certificate for each course", "Guidance on building a portfolio"],
  },
  {
    name: "Data Starter",
    courses: ["python", "sql", "ai-ml"],
    price: "",
    includes: ["Python, SQL and AI / ML in one path", "Certificate for each course", "A data project to showcase"],
  },
];
