// ✏️ Edit this file to update your projects.
// Each project appears as a card in the Projects section.
// Set `featured: true` on one project to make it span two columns.

export interface Project {
  id: number;
  tag: string;
  title: string;
  description: string;
  link: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    tag: "2024",
    title: "An AI Powered Insurance Agent",
    description:
      "Built a full stack web application using React, .Net, and OpenAI's GPT-4 API that serves as an AI-powered insurance agent. The application allows users to interact with the AI agent to ask questions about insurance policies which were uploaded to the application. The AI agent can provide information about policy coverage, claim processes, and other insurance-related inquiries based on the uploaded documents.",
    link: "#",
  },
  {
    id: 2,
    tag: "2024",
    title: "Cargill Operational Efficiency Project",
    description:
      "The purpose of this project was to create a report that addresses the operational inefficiencies experienced at Cargill’s East Savage Grain Elevator during peak harvest seasons, resulting in delays, dissatisfied stakeholders, and reduced profitability. The study evaluates the feasibility of implementing the Grain Elevator Efficiency Management System (GEMS), a cutting-edge solution to streamline processes and enhance operational performance. ",
    link: "#",
  },
  {
    id: 3,
    tag: "2025",
    title: "Google Cloud Platform - Healthcare Revenue Cycle Management",
    description:
     " This project involved building a data lake in Google Cloud Platform (GCP) for Revenue Cycle Management (RCM) in the healthcare domain. The goal was to centralize, clean, and transform data from multiple sources, enabling healthcare providers and insurance companies to streamline billing, claims processing, and revenue tracking. ",
    link: "#",
  },
  {
    id: 4,
    tag: "2024",
    title: "Visual Transit Simulator",
    description:
      "A capstone project which simulates buses and trains through a visual interface in the University of Minnesota - Twin Cities campus.",
    link: "#",
  }
];
