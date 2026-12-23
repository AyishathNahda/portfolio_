import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download, Mail, FileText } from "lucide-react";
import {
  bio,
  certificates,
  email,
  exampleFor,
  fullName,
  projects,
  resumes,
  role,
  skills,
  social,
  type Project,
} from "@/lib/portfolio";

function External({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a target="_blank" rel="noopener noreferrer" href={href}>
      {children}
      <ArrowUpRight size={15} />
    </a>
  );
}
export function Resume() {
  return resumes.map((r) => {
    const url = "/resumes/Ayishath_Nahda_" + r.file + ".pdf";
    return (
      <article key={r.file}>
        <h3>
          <FileText size={20} />
          {r.title}
        </h3>
        <p>{r.summary}</p>
        {r.available ? (
          <>
            <div className="links">
              <a href={url} download>
                <Download size={16} />
                Download PDF
              </a>
              <External href={url}>Open in new tab</External>
            </div>
            <details>
              <summary>Preview PDF</summary>
              <Image
                className="preview"
                src={url.replace(".pdf", ".png")}
                alt={r.title + " résumé, page 1 of 1"}
                width={1080}
                height={1510}
              />
            </details>
          </>
        ) : (
          <small>Updated PDF pending</small>
        )}
      </article>
    );
  });
}
function Availability() {
  return (
    <p>
      <strong>I’m open to internships worldwide.</strong> I’m based in Bengaluru,
      India, and Doha, Qatar, and can work remotely or relocate.
    </p>
  );
}
function Contact() {
  return (
    <>
      <Availability />
      <p>
        I’m interested in software engineering, AI, data science, cloud computing
        and cybersecurity.
      </p>
      <div className="links">
        <a href={"mailto:" + email}>
          <Mail size={16} />
          {email}
        </a>
        <External
          href={
            "https://mail.google.com/mail/?view=cm&fs=1&to=" +
            email +
            "&su=Hello%20Ayishath%20Nahda"
          }
        >
          Gmail
        </External>
        {Object.entries(social).map(([label, url]) => (
          <External href={url} key={label}>
            {label}
          </External>
        ))}
      </div>
    </>
  );
}
function About() {
  return (
    <>
      <Image
        src="/profile.png"
        className="portrait"
        width={100}
        height={110}
        alt={fullName}
      />
      <h3>{fullName}</h3>
      <p>{role}</p>
      <p>{bio}</p>
      <p>
        I’m especially curious about how to evaluate AI systems and make their
        answers easier to check against the original evidence.
      </p>
      <Availability />
      <div className="links">
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </div>
    </>
  );
}
function Education() {
  return (
    <>
      <h3>Alliance University, Bengaluru</h3>
      <p>
        B.Tech in Computer Science and Engineering
        <br />
        Software Product Engineering · Kalvium
        <br />
        2024 – 2028 (expected) · CGPA 9.5/10
      </p>
      <h3>Certifications & training</h3>
      {Object.entries(certificates).map(([title, url]) => (
        <div className="entry" key={title}>
          <External href={url}>{title}</External>
        </div>
      ))}
      <div className="entry">
        Deloitte · Cyber Security Job Simulation · December 2026
      </div>
    </>
  );
}
function Leadership() {
  return (
    <>
      <article className="lead">
        <small>October 2026 – Present</small>
        <h3>Operations Lead</h3>
        <strong>GSX Bangalore · GirlScript Foundation</strong>
        <p>
          Coordinated chapter launch activities, technical events and an AI
          Agents workshop for 100+ participants, supporting technical learning
          and community collaboration.
        </p>
      </article>
      <h3>Open source</h3>
      <p>
        I contributed to{" "}
        <External href="https://github.com/kalviumcommunity/S69_KarasiSonica_Capstone_DreamWeave/pull/23">
          DreamWeave
        </External>
        , a personalized dream journal.
      </p>
      <h3>Campus leadership</h3>
      <p>
        I led Diwali celebrations and a reel-making competition for 50+
        attendees.
      </p>
      <div className="links">
        <External href="https://drive.google.com/file/d/1T5nbISEnP74MvTXhvFvyPYwISfp7x6VX/view">
          Campus events
        </External>
        <External href="https://drive.google.com/file/d/1XE0kt_Juptfi4SgXjB8pbg_GWDbmtTr9/view">
          Certificate
        </External>
      </div>
      <h3>Independent creator</h3>
      <p>
        I’ve published 100+ videos and grown{" "}
        <External href="https://www.youtube.com/@Nahdalogs">Nahdalogs</External>{" "}
        to 3,500+ subscribers.
      </p>
      <h3>AWS Winter Hacks</h3>
      <p>
        I built <Link href="/#project/winterguard">WinterGuard AI</Link> for the
        hackathon to help people compare conditions across an entire outdoor
        activity.
      </p>
    </>
  );
}
function Skills() {
  return (
    <>
      <p>
        Linked skills open a project where I used them. The remaining skills
        cover tools, coursework and fundamentals.
      </p>
      {Object.entries(skills).map(([title, items]) => (
        <article key={title}>
          <h3>{title}</h3>
          <div className="tags">
            {items.split(", ").map((skill) => {
              const p = exampleFor(skill);
              return p ? (
                <a key={skill} href={"/#project/" + p.id} title={p.title}>
                  {skill} <ArrowUpRight size={13} />
                </a>
              ) : (
                <span key={skill}>{skill}</span>
              );
            })}
          </div>
        </article>
      ))}
    </>
  );
}
export function CaseStudy({ project: p }: { project: Project }) {
  return (
    <>
      <h3>Problem</h3>
      <p>{p.problem}</p>
      <h3>What I built</h3>
      <p>{p.solution}</p>
      {p.result && <p className="result">{p.result}</p>}
      <p>
        <strong>Stack</strong> · {p.stack}
      </p>
      <div className="links">
        <External href={p.repo}>GitHub</External>
        {p.demo && <External href={p.demo}>Live demo</External>}
        {p.video && <External href={p.video}>Watch demo</External>}
      </div>
      {p.id === "winterguard" && (
        <details>
          <summary>Preview local demo</summary>
          <Image
            alt="WinterGuard's simulated outing recommendation"
            src="/winterguard.webp"
            width={960}
            height={1233}
          />
        </details>
      )}
    </>
  );
}
function Projects() {
  return projects.map((p) => (
    <article key={p.id}>
      {p.id === "winterguard" && <small>Current Project</small>}
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
      <details>
        <summary>Engineering details</summary>
        <CaseStudy project={p} />
      </details>
    </article>
  ));
}
export const sections = {
  about: About,
  projects: Projects,
  skills: Skills,
  achievements: Leadership,
  education: Education,
  resume: Resume,
  contact: Contact,
};
export const labels = {
  about: "About me",
  projects: "Projects",
  skills: "Technical skills",
  achievements: "Leadership & community",
  education: "Education & certifications",
  resume: "Résumés",
  contact: "Contact",
};
export function Panel({ route }: { route: keyof typeof sections }) {
  const Content = sections[route];
  return (
    <section id={route}>
      <h2>{labels[route]}</h2>
      <Content />
    </section>
  );
}
export function Recruiter() {
  return (
    <>
      <h1>{fullName}</h1>
      <strong>{role}</strong>
      <p>{bio}</p>
      <Contact />
      {(
        ["projects", "resume", "skills", "achievements", "education"] as const
      ).map((id) => (
        <Panel key={id} route={id} />
      ))}
    </>
  );
}
