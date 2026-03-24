// ✏️ Add rich content for each project here as React components.
// Import and use them as { type: "node", component: <GcpContent /> } in page.tsx

const gold = "#c9a84c";
const dim = "#7a7068";
const body = "#b0a898";

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h3 style={{ color: gold, fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px", marginTop: "40px" }}>
      {children}
    </h3>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 style={{ color: "#e8e0d4", fontFamily: "var(--font-cormorant)", fontWeight: 400, fontSize: "1.15rem", marginBottom: "6px", marginTop: "20px" }}>
      {children}
    </h4>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ color: body, fontFamily: "var(--font-cormorant)", fontWeight: 300, fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "8px" }}>
      {children}
    </p>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li style={{ display: "flex", gap: "12px", marginBottom: "6px" }}>
      <span style={{ marginTop: "10px", width: "4px", height: "4px", borderRadius: "50%", background: gold, flexShrink: 0 }} />
      <span style={{ color: body, fontFamily: "var(--font-cormorant)", fontWeight: 300, fontSize: "1.05rem", lineHeight: 1.8 }}>
        {children}
      </span>
    </li>
  );
}

function Divider() {
  return <div style={{ width: "100%", height: "1px", background: "#2a2520", margin: "32px 0" }} />;
}

export function GcpContent() {
  return (
    <div style={{ maxWidth: "860px" }}>

      <Heading>GCP Services Used</Heading>
      <Body>This project leverages multiple GCP services to build an efficient and scalable RCM Data Lake:</Body>
      <ul style={{ listStyle: "none", padding: 0, margin: "12px 0" }}>
        <Bullet><strong>Google Cloud Storage (GCS):</strong> Stores raw and processed data files.</Bullet>
        <Bullet><strong>BigQuery:</strong> Serves as the analytical engine for storing and querying structured data.</Bullet>
        <Bullet><strong>Dataproc:</strong> Used for large-scale data processing with Apache Spark.</Bullet>
        <Bullet><strong>Cloud Composer (Apache Airflow):</strong> Automates ETL pipelines and workflow orchestration.</Bullet>
        <Bullet><strong>Cloud SQL (MySQL):</strong> Stores transactional Electronic Medical Records (EMR) data.</Bullet>
        <Bullet><strong>GitHub & Cloud Build:</strong> Enables version control and CI/CD implementation.</Bullet>
        <Bullet><strong>CI/CD:</strong> Automates deployment pipelines for data processing and ETL workflows.</Bullet>
      </ul>

      <Divider />

      <Heading>Key Techniques Involved</Heading>
      <Body>This project follows best practices to ensure scalability, reliability, and efficiency:</Body>

      <SubHeading>Metadata-Driven Approach</SubHeading>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <Bullet>Uses configs to dynamically configure ETL pipelines instead of hardcoded logic.</Bullet>
        <Bullet>Reduces manual intervention and increases automation.</Bullet>
      </ul>

      <SubHeading>Slowly Changing Dimensions (SCD) Type 2</SubHeading>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <Bullet>Tracks historical changes in dimension tables (e.g., patient details, transaction updates).</Bullet>
        <Bullet>Maintains data history by adding new records instead of overwriting existing data.</Bullet>
      </ul>

      <SubHeading>Common Data Model (CDM)</SubHeading>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <Bullet>Standardizes data across multiple hospitals to maintain consistency.</Bullet>
        <Bullet>Maps raw data into a unified schema for easier analytics and interoperability.</Bullet>
      </ul>

      <SubHeading>Medallion Architecture (Bronze → Silver → Gold)</SubHeading>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <Bullet><strong>Bronze Layer:</strong> Stores raw, unprocessed data.</Bullet>
        <Bullet><strong>Silver Layer:</strong> Cleanses, transforms, and enriches data.</Bullet>
        <Bullet><strong>Gold Layer:</strong> Stores aggregated and business-ready data for reporting.</Bullet>
      </ul>

      <SubHeading>Other Best Practices</SubHeading>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <Bullet><strong>Logging & Monitoring:</strong> Tracks pipeline execution, errors, and performance metrics.</Bullet>
        <Bullet><strong>Error Handling:</strong> Robust mechanisms to capture, log, and resolve errors during ingestion.</Bullet>
        <Bullet><strong>CI/CD:</strong> Automates deployment using GitHub + Cloud Build.</Bullet>
        <Bullet><strong>Data Validation:</strong> Checks for missing values, incorrect formats, and duplicates.</Bullet>
        <Bullet><strong>Access Controls:</strong> IAM roles and permissions to secure sensitive data.</Bullet>
        <Bullet><strong>Compliance:</strong> Adheres to HIPAA and other healthcare regulations.</Bullet>
      </ul>

      <Divider />

      <Heading>What is RCM?</Heading>
      <Body>
        Revenue Cycle Management (RCM) is the financial process that healthcare providers use to track patient care episodes from registration and appointment scheduling to the final payment of a balance. This ensures smooth operations by managing patient details, billing, insurance claims, and payments efficiently.
      </Body>

      <SubHeading>RCM Process Breakdown</SubHeading>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <Bullet><strong>Patient Visit Initiation:</strong> Patient details and insurance information are collected. Identifies who will be responsible for payment.</Bullet>
        <Bullet><strong>Service Provision:</strong> Includes daily checkups, treatments, surgeries, and other medical services.</Bullet>
        <Bullet><strong>Billing Generation:</strong> The hospital generates an itemized bill for the services provided.</Bullet>
        <Bullet><strong>Claims Review:</strong> Insurance companies review the bill — they may accept fully, pay partially, or reject.</Bullet>
        <Bullet><strong>Payments & Follow-ups:</strong> If only partial payment is covered, the patient may pay the remainder. Hospitals follow up on outstanding payments.</Bullet>
        <Bullet><strong>Tracking & Improvement:</strong> Ensures financial sustainability while maintaining quality care.</Bullet>
      </ul>

      <Divider />

      <Heading>Data Sources</Heading>

      <SubHeading>EMR (Electronic Medical Records) — Cloud SQL</SubHeading>
      <Body>Two hospitals with separate databases (hospital_a_db, hospital_b_db), each storing data on patients, providers, departments, transactions, and encounters.</Body>

      <SubHeading>Claims Data</SubHeading>
      <Body>Comes from insurance companies as flat files, stored in the data lake landing zone on a monthly basis.</Body>

      <SubHeading>Public APIs</SubHeading>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <Bullet><strong>CPT Codes:</strong> Standardized system to describe medical, surgical, and diagnostic procedures.</Bullet>
        <Bullet><strong>NPI Data:</strong> Unique identifiers for healthcare providers.</Bullet>
        <Bullet><strong>ICD Codes:</strong> Standardized disease codes and descriptions.</Bullet>
      </ul>

      <Divider />

      <Heading>Data Engineering Workflow</Heading>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <Bullet><strong>Extract:</strong> PySpark jobs for EMR data, flat file ingestion for claims, API calls for CPT/NPI/ICD.</Bullet>
        <Bullet><strong>Transform:</strong> Clean and standardize data, convert into structured fact and dimension tables.</Bullet>
        <Bullet><strong>Load:</strong> Store fact and dimension tables in BigQuery for analytics and reporting.</Bullet>
        <Bullet><strong>Orchestrate:</strong> Manage all job dependencies and execution order.</Bullet>
        <Bullet><strong>Report:</strong> Provide data for dashboards and KPIs to optimize revenue performance.</Bullet>
      </ul>

      <Divider />

      <Heading>Expected Outcomes</Heading>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <Bullet><strong>Efficient Data Pipeline:</strong> Automated ingestion and transformation of RCM data.</Bullet>
        <Bullet><strong>Structured Data Warehouse:</strong> Gold tables in BigQuery for analytical queries.</Bullet>
        <Bullet><strong>KPI Dashboards:</strong> Insights into revenue collection, claims processing efficiency, and financial trends.</Bullet>
      </ul>

    </div>
  );
}