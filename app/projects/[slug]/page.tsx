import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import { GcpContent } from "@/data/projectContent";

type NodeBlock = { type: "node"; component: React.ReactNode };
type ContentBlock = TextBlock | ImageBlock | ImagesBlock | PdfBlock | NodeBlock;

type TextBlock = { type: "text"; heading?: string; body: string };
type ImageBlock = { type: "image"; src: string; alt?: string };
type ImagesBlock = { type: "images"; srcs: string[] };
type PdfBlock = { type: "pdf"; src: string };

interface ProjectDetail {
  overview: string;
  role: string;
  year: string;
  tech: string[];
  outcomes: string[];
  content?: ContentBlock[];
}

const projectDetails: Record<string, ProjectDetail> = {
  "ai-insurance-agent": {
    overview: `Built a full stack web application using React, .NET, and OpenAI's GPT-4 API that serves as an AI-powered insurance agent. The application allows users to interact with the AI agent to ask questions about insurance policies which were uploaded to the application. The AI agent can provide information about policy coverage, claim processes, and other insurance-related inquiries based on the uploaded documents.`,
    role: "Full Stack Developer",
    year: "2024",
    tech: ["React", "C#", ".NET", "OpenAI GPT-4", "Azure"],
    outcomes: [
      "Reduced time to answer policy questions by automating document retrieval",
      "Integrated GPT-4 with custom prompt engineering for accurate insurance responses",
      "Built secure document upload and parsing pipeline",
    ],
    content: [
      // ✏️ Add your slides here once dropped into public/projects/ai-insurance-agent/
      { type: "images", srcs: [
        "/projects/ai-insurance-agent/Slide1.jpg",
        "/projects/ai-insurance-agent/Slide2.jpg",
        "/projects/ai-insurance-agent/Slide3.jpg",
        "/projects/ai-insurance-agent/Slide4.jpg",
        "/projects/ai-insurance-agent/Slide5.jpg",
        "/projects/ai-insurance-agent/Slide6.jpg",
        "/projects/ai-insurance-agent/Slide7.jpg",
        "/projects/ai-insurance-agent/Slide8.jpg",
        "/projects/ai-insurance-agent/Slide9.jpg",
        "/projects/ai-insurance-agent/Slide10.jpg",
        "/projects/ai-insurance-agent/Slide11.jpg",
      ]},
    ],
  },

  "cargill-operational-efficiency": {
    overview: `The purpose of this project was to create a report that addresses the operational inefficiencies experienced at Cargill's East Savage Grain Elevator during peak harvest seasons, resulting in delays, dissatisfied stakeholders, and reduced profitability. The study evaluates the feasibility of implementing the Grain Elevator Efficiency Management System (GEMS), a cutting-edge solution to streamline processes and enhance operational performance.`,
    role: "Business Analyst & Report Author",
    year: "2024",
    tech: ["Process Modeling", "Financial Analysis", "ROI Analysis", "Requirements Gathering"],
    outcomes: [
      "Identified key bottlenecks in peak harvest season operations",
      "Proposed GEMS system with full feasibility and ROI analysis",
      "Delivered stakeholder-ready report with implementation roadmap",
    ],
    content: [
      // ✏️ Drop your PDF in public/projects/cargill-operational-efficiency/report.pdf and uncomment:
      { type: "pdf", src: "/projects/cargill-operational-efficiency/cargill.pdf" }
    ],
  },

  "gcp-healthcare-rcm": {
    overview: `This project involved building a data lake in Google Cloud Platform (GCP) for Revenue Cycle Management (RCM) in the healthcare domain. The goal was to centralize, clean, and transform data from multiple sources, enabling healthcare providers and insurance companies to streamline billing, claims processing, and revenue tracking.`,
    role: "Data Engineer & Analyst",
    year: "2025",
    tech: ["Google Cloud Platform", "Databricks", "SQL", "Python", "PowerBI"],
    outcomes: [
      "Built end-to-end data lake pipeline on GCP",
      "Centralized billing and claims data from multiple healthcare sources",
      "Enabled real-time revenue tracking dashboards in PowerBI",
    ],
    content: [
      // ✏️ Drop your diagrams in public/projects/gcp-healthcare-rcm/ and uncomment:
      // { type: "images", srcs: ["/projects/gcp-healthcare-rcm/diagram1.jpg"] },
      { type: "node", component: <GcpContent /> },
      { type: "images", srcs: ["/projects/gcp-healthcare-rcm/GetImage.png",
                               "/projects/gcp-healthcare-rcm/GetImage1.png",
                                "/projects/gcp-healthcare-rcm/GetImage2.png",
                                "/projects/gcp-healthcare-rcm/GetImage3.png",
                                "/projects/gcp-healthcare-rcm/GetImage4.png",
                                "/projects/gcp-healthcare-rcm/GetImage5.png",
                                "/projects/gcp-healthcare-rcm/GetImage6.png",
                                "/projects/gcp-healthcare-rcm/GetImage7.png", 
                                "/projects/gcp-healthcare-rcm/GetImage8.png",
                                "/projects/gcp-healthcare-rcm/GetImage9.png",
                                "/projects/gcp-healthcare-rcm/GetImage10.png",
      ] },
    ],
  },

  "visual-transit-simulator": {
    overview: `A capstone project which simulates buses and trains through a visual interface on the University of Minnesota - Twin Cities campus.`,
    role: "Software Developer",
    year: "2024",
    tech: ["Java", "JavaScript", "HTML", "WebSockets", "OOP", "System Design"],
    outcomes: [
      "Simulated real UMN campus bus and train routes",
      "Built visual browser interface for real-time vehicle tracking",
      "Implemented WebSocket communication between simulator and visualization modules",
      "Modeled real-world transit entities using object-oriented design patterns",
    ],
    content: [
      {
        type: "text",
        heading: "The Visual Transit Simulator Software",
        body: `This is the visual transit simulator (VTS) software. The current VTS software models vehicle transit around the University of Minnesota campus. Specifically, the software simulates the behavior of vehicles and passengers on campus. The VTS software currently supports two types of vehicles: buses and trains. Vehicles provide service for a line. A line is made by two routes: an outbound and an inbound route. Vehicles go along a route, make stops, and pick up/drop off passengers.

The simulation operates over a certain number of time units. In each time unit, the VTS software updates the state of the simulation by creating passengers at stops, moving vehicles along the routes, allowing a vehicle to pick up passengers at a stop, etc. The simulation is configured using a configuration file that specifies the simulated lines, the stops of the routes, and how likely it is that a passenger will show up at a certain stop at each time unit.

Routes must be defined in pairs — there should be both an outbound and inbound route, and the routes should be specified one after the other. The ending stop of the outbound route should be at the same location as the starting stop of the inbound route, and vice versa. After a vehicle has passed a stop, it is possible for passengers to show up at stops the vehicle has already passed. For this reason, the simulator supports multiple vehicles to pick up new passengers. Each vehicle has its own understanding of its own route. Vehicles do not make more than one trip in the line they serve. When a vehicle finishes both of its routes, it exits the simulation.

The VTS software is divided into two main modules: the visualization module and the simulator module. The visualization module displays the state of the simulation in a browser and is written in JavaScript and HTML. The simulator module is a web server application written in Java. The simulator module is divided into two parts: model classes and webserver classes. The model classes model real-world entities such as vehicles, and the webserver classes orchestrate the simulation. The two modules communicate with each other using WebSockets.

The user interacts with the visualization module using the browser and can specify how long the simulation will run and how often new vehicles will be added to a route. The user also specifies when to start and pause the simulation.`,
      },
      {
        type: "image",
        src: "/projects/visual-transit-simulator/vst.png",
        alt: "Visual Transit Simulator GUI",
      },
      {
        type: "text",
        heading: "VTS Software Details — Simulation Configuration",
        body: `LINE_START, BUS_LINE, Campus Connector

        ROUTE_START, East Bound

        STOP, Blegen Hall, 44.972392, -93.243774, .15
        STOP, Coffman, 44.973580, -93.235071, .3
        STOP, Oak Street at University Avenue, 44.975392, -93.226632, .025
        STOP, Transitway at 23rd Avenue SE, 44.975837, -93.222174, .05
        STOP, Transitway at Commonwealth Avenue, 44.980753, -93.180669, .05
        STOP, State Fairgrounds Lot S-108, 44.983375, -93.178810, .01
        STOP, Buford at Gortner Avenue, 44.984540, -93.181692, .01
        STOP, St. Paul Student Center, 44.984630, -93.186352, 0

        ROUTE_END

        ROUTE_START, West Bound

        STOP, St. Paul Student Center, 44.984630, -93.186352, .35
        STOP, Buford at Gortner Avenue, 44.984482, -93.181657, .05
        STOP, State Fairgrounds Lot S-108, 44.983703, -93.178846, .01
        STOP, Transitway at Commonwealth Avenue, 44.980663, -93.180808, .01
        STOP, Thompson Center & 23rd Avenue SE, 44.976397, -93.221801, .025
        STOP, Ridder Arena, 44.978058, -93.229176, .05
        STOP, Pleasant Street at Jones-Eddy Circle, 44.978366, -93.236038, .1
        STOP, Bruininks Hall, 44.974549, -93.236927, .3
        STOP, Blegen Hall, 44.972638, -93.243591, 0

        ROUTE_END

        LINE_END

        STORAGE_FACILITY_START

        SMALL_BUSES, 3
        LARGE_BUSES, 2
        ELECTRIC_TRAINS, 1
        DIESEL_TRAINS, 5

        STORAGE_FACILITY_END`,
      },
    ],
  },
};

// Render a single content block
function Block({ block }: { block: ContentBlock }) {
  if (block.type === "text") {
    return (
      <div className="mb-16">
        {block.heading && (
          <div className="font-mono text-[0.65rem] tracking-[0.3em] uppercase mb-6 flex items-center gap-3" style={{ color: "#c9a84c" }}>
            <span className="w-7 h-px block" style={{ background: "#c9a84c" }} />
            {block.heading}
          </div>
        )}
        <p
          className="font-cormorant font-light leading-[1.85] max-w-3xl"
          style={{ fontSize: "1.1rem", color: "#b0a898", whiteSpace: "pre-line" }}
        >
          {block.body}
        </p>
      </div>
    );
  }

  if (block.type === "node") {
  return <div className="mb-16">{block.component}</div>;
  }
  
  if (block.type === "image") {
    return (
      <div className="mb-16">
        <img
          src={block.src}
          alt={block.alt ?? ""}
          className="w-full border"
          style={{ borderColor: "#2a2520" }}
        />
      </div>
    );
  }

  if (block.type === "images") {
    return (
      <div className="mb-16 flex flex-col gap-4">
        {block.srcs.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Image ${i + 1}`}
            className="w-full border"
            style={{ borderColor: "#2a2520" }}
          />
        ))}
      </div>
    );
  }

  if (block.type === "pdf") {
    return (
      <div className="mb-16">
        <div className="font-mono text-[0.65rem] tracking-[0.3em] uppercase mb-6 flex items-center gap-3" style={{ color: "#c9a84c" }}>
          <span className="w-7 h-px block" style={{ background: "#c9a84c" }} />
          Full Report
        </div>
        <iframe
          src={block.src}
          className="w-full border"
          style={{ height: "80vh", borderColor: "#2a2520" }}
        />
      </div>
    );
  }

  return null;
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const details = projectDetails[slug];

  if (!project || !details) notFound();

  return (
    <main className="min-h-screen" style={{ background: "#0a0908", color: "#e8e0d4" }}>
      {/* Back nav */}
      <div className="px-20 pt-10 max-md:px-7">
        <Link
          href="/#projects"
          className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-text-dim no-underline inline-flex items-center gap-2 hover:text-gold transition-colors duration-300"
        >
          ← Back to projects
        </Link>
      </div>

      {/* Hero */}
      <div className="px-20 pt-16 pb-20 border-b max-md:px-7" style={{ borderColor: "#2a2520" }}>
        <div className="font-mono text-[0.65rem] tracking-[0.3em] uppercase mb-6 flex items-center gap-3" style={{ color: "#c9a84c" }}>
          <span className="w-7 h-px block" style={{ background: "#c9a84c" }} />
          {project.tag}
        </div>
        <h1
          className="font-cormorant font-light leading-[1.1] mb-8 max-w-4xl"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontFamily: "var(--font-cormorant)" }}
        >
          {project.title}
        </h1>

        {/* Meta row */}
        <div className="flex gap-16 flex-wrap max-md:gap-8">
          <div>
            <div className="font-mono text-[0.6rem] tracking-[0.2em] uppercase mb-2" style={{ color: "#7a7068" }}>Role</div>
            <div className="font-cormorant text-[1.05rem]" style={{ color: "#b0a898" }}>{details.role}</div>
          </div>
          <div>
            <div className="font-mono text-[0.6rem] tracking-[0.2em] uppercase mb-2" style={{ color: "#7a7068" }}>Year</div>
            <div className="font-cormorant text-[1.05rem]" style={{ color: "#b0a898" }}>{details.year}</div>
          </div>
          <div>
            <div className="font-mono text-[0.6rem] tracking-[0.2em] uppercase mb-2" style={{ color: "#7a7068" }}>Tech & Tools</div>
            <div className="flex flex-wrap gap-2 mt-1">
              {details.tech.map((t) => (
                <span key={t} className="font-mono text-[0.6rem] tracking-[0.1em] px-3 py-1 border" style={{ borderColor: "#2a2520", color: "#c9a84c" }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Overview + Outcomes */}
      <div className="px-20 py-20 grid grid-cols-3 gap-20 max-md:px-7 max-md:grid-cols-1 max-md:gap-12" style={{ borderBottom: "1px solid #2a2520" }}>
        <div className="col-span-2">
          <div className="font-mono text-[0.65rem] tracking-[0.3em] uppercase mb-6 flex items-center gap-3" style={{ color: "#c9a84c" }}>
            <span className="w-7 h-px block" style={{ background: "#c9a84c" }} />
            Overview
          </div>
          <p className="font-cormorant font-light leading-[1.85]" style={{ fontSize: "1.15rem", color: "#b0a898" }}>
            {details.overview}
          </p>
        </div>
        <div>
          <div className="font-mono text-[0.65rem] tracking-[0.3em] uppercase mb-6 flex items-center gap-3" style={{ color: "#c9a84c" }}>
            <span className="w-7 h-px block" style={{ background: "#c9a84c" }} />
            Key Outcomes
          </div>
          <ul className="flex flex-col gap-5">
            {details.outcomes.map((outcome, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-2 w-1 h-1 rounded-full shrink-0" style={{ background: "#c9a84c" }} />
                <span className="font-cormorant font-light leading-[1.6]" style={{ fontSize: "1.05rem", color: "#b0a898" }}>
                  {outcome}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Content blocks */}
      {details.content && details.content.length > 0 && (
        <div className="px-20 py-20 max-md:px-7">
          {details.content.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      )}
    </main>
  );
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}