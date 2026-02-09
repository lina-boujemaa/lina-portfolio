export type Project = {
  slug: string;
  title: string;
  tagline: string;
  visibility: "public" | "private";
  links: {
    github?: string;
    demo?: string;
    video?: string;
  };
  stack: string[];
  highlights: string[];
  problem: string;
  solution: string;
  impact: string[];
};

export const projects: Project[] = [
  {
    slug: "cloud-k3s-deployment",
    title: "Cloud Deployment: K3s + GitLab CI/CD + Monitoring",
    tagline: "Production-style deployment with CI/CD, SSO, TLS, and observability.",
    visibility: "private",
    links: {
      // github: "", // private repo; leave empty or add if public later
    },
    stack: ["K3s", "Kubernetes", "Terraform", "Ansible", "Helm", "GitLab CI/CD", "Prometheus", "Grafana", "Authentik", "Let’s Encrypt"],
    highlights: [
      "Infra as Code + automated deployments",
      "Secure access (SSO) + automated TLS",
      "Monitoring dashboards and alerts foundations",
    ],
    problem:
      "Deploy and operate a web platform on cloud infrastructure with repeatable, secure, and observable releases.",
    solution:
      "Provisioned infra using Terraform/Ansible, deployed services to K3s with Helm, automated delivery via GitLab CI/CD, secured access with Authentik, and enabled TLS/monitoring.",
    impact: [
      "Reduced manual deployment steps with CI/CD automation",
      "Improved reliability and visibility through monitoring",
      "Enabled secure access patterns suitable for production",
    ],
  },
  {
    slug: "ecommerce-microservices",
    title: "E-commerce Microservices Architecture",
    tagline: "Microservices-based e-commerce platform with scalable services.",
    visibility: "private",
    links: {},
    stack: ["Java", "Spring Boot", "Microservices", "SQL"],
    highlights: ["Service separation", "API design", "Scalable architecture"],
    problem: "Build an e-commerce system that scales and separates concerns cleanly.",
    solution: "Designed independent services with well-defined APIs, persistence, and communication patterns.",
    impact: ["Clear separation of domains", "Easier maintenance and scaling"],
  },
  {
    slug: "eeg-ml-epilepsy",
    title: "EEG ML: Epileptic Patient Identification",
    tagline: "Machine learning pipeline for EEG signal classification.",
    visibility: "private",
    links: {},
    stack: ["Python", "Machine Learning"],
    highlights: ["Feature engineering", "Model evaluation", "Signal classification"],
    problem: "Identify epileptic patients from EEG data accurately.",
    solution: "Built an ML workflow from preprocessing to model evaluation and tuning.",
    impact: ["Improved classification performance through iterative evaluation"],
  },
  {
    slug: "task-manager-flutter",
    title: "Task Management App (Flutter + Firebase)",
    tagline: "Mobile app for task tracking with authentication and realtime data.",
    visibility: "private",
    links: {},
    stack: ["Flutter", "Firebase"],
    highlights: ["Auth", "Realtime database", "Mobile UX"],
    problem: "Create a reliable mobile workflow for managing tasks across devices.",
    solution: "Implemented Firebase auth + data sync and a clean task management UI.",
    impact: ["Fast cross-platform delivery and realtime sync"],
  },
];
