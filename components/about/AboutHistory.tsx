"use client";
import { motion } from "motion/react";
import React from "react";

export default function History() {
  const data = [
    {
      title: "May 2027",
      content: (
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-accent)]">
            Rutgers, The State University of New Jersey
          </h3>
          <p className="text-[var(--muted-foreground)]">Rutgers Business School</p>
          <p className="italic text-[var(--muted-foreground)]">GPA: 3.6 — Dean’s List Sophomore – Junior Year</p>
          <ul className="list-disc list-inside text-[var(--foreground)] mt-2 space-y-1">
            <li>Double Bachelor&apos;s in Computer Science and Business Analytics &amp; Information Technology (BAIT)</li>
            <li>Coursework: Software Methodology, Algorithms, Database Design, Data Structures, Statistical and Regression Methods</li>
            <li>Marketing Committee member of Road to Silicon Valley; attended San Francisco Startup Grind Conference 2024 and 2025</li>
          </ul>
        </div>
      ),
    },
    {
      title: "September 2026 – Present",
      content: (
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-accent)]">
            AI &amp; Enterprise Data Analytics Co-Op
          </h3>
          <p className="text-[var(--muted-foreground)]">Macy&apos;s</p>
          <ul className="list-disc list-inside text-[var(--foreground)] mt-2 space-y-1">
            <li>Extended into a part-time role based on Summer 2026 internship performance</li>
            <li>Investigated and resolved a critical pricing-recommendation edge case in the pre-event pipeline, tracing data lineage in GCP</li>
            <li>Collaborate in an Agile environment using bi-weekly sprints to deliver production-ready features across data engineering, AI, and machine learning services</li>
          </ul>
        </div>
      ),
    },
    {
      title: "June 2026 – August 2026",
      content: (
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-accent)]">
            AI &amp; Enterprise Data Analytics Intern
          </h3>
          <p className="text-[var(--muted-foreground)]">Macy&apos;s</p>
          <ul className="list-disc list-inside text-[var(--foreground)] mt-2 space-y-1">
            <li>Architected and deployed a multi-agentic AI chatbot using Vertex AI Reasoning Engine, BigQuery, and GCP, enabling 200+ merchants to query real-time event metrics; reduced data lookup latency from over 4 minutes to under 60 seconds</li>
            <li>Developed an 11-source medallion-architecture data pipeline (BigQuery SQL) to ensure data reliability for agentic projects</li>
          </ul>
        </div>
      ),
    },
    {
      title: "March 2026 – Present",
      content: (
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-accent)]">
            Full Stack Developer
          </h3>
          <p className="text-[var(--muted-foreground)]">TaxFlow · Stealth Startup</p>
          <ul className="list-disc list-inside text-[var(--foreground)] mt-2 space-y-1">
            <li>Architected a full-stack transaction classification web app using Railway, Vercel, and Supabase/PostgreSQL pre-launch</li>
            <li>Integrated Stripe Financial Connections API to securely ingest user bank data</li>
            <li>Developed a hybrid ML + LLM classification engine to automate transaction categorization with high precision across diverse financial datasets</li>
          </ul>
        </div>
      ),
    },
    {
      title: "October 2025 – May 2026",
      content: (
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-accent)]">
            AI Technician Co-Op
          </h3>
          <p className="text-[var(--muted-foreground)]">Construction Specialties Group</p>
          <ul className="list-disc list-inside text-[var(--foreground)] mt-2 space-y-1">
            <li>Extended into a part-time co-op role following the Summer 2025 internship</li>
            <li>Designed and integrated a multi-agent ITSM proof-of-concept using Microsoft AI Foundry, SerpAPI, MCP, and Microsoft Fabric, featuring a custom Microsoft Graph API MCP server for automated agentic workflows and appointment scheduling</li>
            <li>Researched and documented AI tools, MCP, RAG, and vectorization, establishing technical documentation and reproducibility frameworks for future enterprise AI initiatives</li>
          </ul>
        </div>
      ),
    },
    {
      title: "June 2025 – August 2025",
      content: (
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-accent)]">
            AI Engineer Intern
          </h3>
          <p className="text-[var(--muted-foreground)]">Construction Specialties Group</p>
          <ul className="list-disc list-inside text-[var(--foreground)] mt-2 space-y-1">
            <li>Independently ideated, built, and deployed a multi-agent analytics app (Python ADK, Microsoft AI Foundry), turning raw Fabric data into interactive dashboards with self-service access to real-time metrics and charts</li>
            <li>Built an HR policy chatbot (GPT-4o-mini) with strict data privacy guardrails and response validation</li>
          </ul>
        </div>
      ),
    },
    {
      title: "May 2024 – Present",
      content: (
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-accent)]">
            Head Supervisor / IT Support Specialist
          </h3>
          <p className="text-[var(--muted-foreground)]">Rutgers Office of Information Technology</p>
          <ul className="list-disc list-inside text-[var(--foreground)] mt-2 space-y-1">
            <li>Lead, train, and direct a 200-consultant IT support team managing daily operations across university help desk services</li>
            <li>Oversee enterprise ServiceNow ticket queues, helping resolve 1,000+ daily technical requests for 100K+ students, faculty, and staff</li>
            <li>Managed outages independently during late shifts</li>
          </ul>
        </div>
      ),
    },
    {
      title: "October 2021 – February 2025",
      content: (
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-accent)]">
            Manager
          </h3>
          <p className="text-[var(--muted-foreground)]">Kuay Tiew Noodles and More</p>
          <ul className="list-disc list-inside text-[var(--foreground)] mt-2 space-y-1">
            <li>Supervised 10+ staff, maintained 4.6 Google rating</li>
            <li>Designed menus with Adobe InDesign, Illustrator, Photoshop</li>
            <li>Handled customer service challenges in high-pressure environment</li>
          </ul>
        </div>
      ),
    },
    {
      title: "Summer 2023 – 2024",
      content: (
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-accent)]">
            IT Intern
          </h3>
          <p className="text-[var(--muted-foreground)]">Voorhees High School</p>
          <ul className="list-disc list-inside text-[var(--foreground)] mt-2 space-y-1">
            <li>Reimaged and refurbished 1,000+ laptops/desktops</li>
            <li>Repaired laptops (screens, batteries, keyboards)</li>
          </ul>
        </div>
      ),
    },
    {
      title: "June 2023",
      content: (
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-accent)]">
            Computer Science & Applied Engineering Academy
          </h3>
          <p className="text-[var(--muted-foreground)]">Voorhees High School</p>
          <p className="italic text-[var(--muted-foreground)]">GPA: 3.7 — National Technical Honors Society</p>
          <ul className="list-disc list-inside text-[var(--foreground)] mt-2 space-y-1">
            <li>1 of 25 students in a four-year technical program covering Java, Python, SQL, machine learning, robotics, and cybersecurity</li>
            <li>Girls Who Code mentor at a local middle school; led weekly Java fundamentals workshops for 15 girls</li>
          </ul>
        </div>
      ),
    },
  ];

  return (
    <section id="timeline" className="px-6 pb-8 pt-24 scroll-mt-24 bg-[var(--background)] text-[var(--foreground)] relative z-10 overflow-hidden transition-colors duration-500">
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-[var(--foreground)] leading-none mb-12"
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            letterSpacing: '-0.01em',
          }}
        >
          experience &amp; education
        </h2>

        {data.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: index * 0.04, ease: 'easeOut' }}
            className="group grid grid-cols-[2.5rem_1fr] gap-x-6 py-8 border-t border-[var(--border)]"
          >
            <span
              className="font-mono text-sm pt-0.5 text-[var(--color-accent)] tabular-nums"
              aria-hidden
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <span className="inline-block font-mono text-xs text-[var(--muted-foreground)] tracking-wide mb-2">
                {item.title}
              </span>
              {item.content}
            </div>
          </motion.div>
        ))}

        <div className="border-t border-[var(--border)]" />
      </div>
    </section>
  );
}

