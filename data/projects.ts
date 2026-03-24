// ✏️ Edit this file to update your projects.

export interface Project {
  id: number;
  slug: string;
  tag: string;
  title: string;
  description: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "ai-insurance-agent",
    tag: "2024",
    title: "An AI Powered Insurance Agent",
    description:
      "Built a full stack web application using React, .Net, and OpenAI's GPT-4 API that serves as an AI-powered insurance agent. The application allows users to interact with the AI agent to ask questions about insurance policies which were uploaded to the application.",
  },
  {
    id: 2,
    slug: "cargill-operational-efficiency",
    tag: "2024",
    title: "Cargill Operational Efficiency Project",
    description:
      "The purpose of this project was to create a report that addresses the operational inefficiencies experienced at Cargill's East Savage Grain Elevator during peak harvest seasons, resulting in delays, dissatisfied stakeholders, and reduced profitability.",
  },
  {
    id: 3,
    slug: "gcp-healthcare-rcm",
    tag: "2025",
    title: "GCP Healthcare Revenue Cycle Management",
    description:
      "This project involved building a data lake in Google Cloud Platform for Revenue Cycle Management in the healthcare domain, centralizing and transforming data from multiple sources to streamline billing, claims processing, and revenue tracking.",
  },
  {
    id: 4,
    slug: "visual-transit-simulator",
    tag: "2024",
    title: "Visual Transit Simulator",
    description:
      "A capstone project which simulates buses and trains through a visual interface on the University of Minnesota - Twin Cities campus.",
  },
];