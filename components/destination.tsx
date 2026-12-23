import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Monitor,
  Wifi,
  X,
  Files,
  Network,
  HeartPulse,
  ChartColumn,
  CloudSnow,
  GraduationCap,
  Mail,
  ShoppingBag,
} from "lucide-react";
import { CaseStudy } from "./portfolio";

import { projects, categories } from "@/lib/portfolio";
import { cue } from "@/lib/sound";

const symbols = [
  CloudSnow,
  Files,
  Network,
  Mail,
  ChartColumn,
  HeartPulse,
  GraduationCap,
  Files,
  ShoppingBag,
];
const colors = [
  "#74ddff",
  "#b4a0ff",
  "#ffa8be",
  "#8fe8ca",
  "#b6d1ff",
  "#ffd88d",
  "#96ddff",
  "#e3b1ff",
  "#8eddd5",
];

export function Desktop({ route }: { route: string }) {
  const [time, clock] = useState("");
  const [filter, choose] = useState("All");
  const current = projects.find((p) => route === "project/" + p.id);
  useEffect(() => {
    const tick = () =>
      clock(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    const id = window.setInterval(tick, 10000);
    const start = window.setTimeout(tick, 0);
    return () => {
      clearInterval(id);
      clearTimeout(start);
    };
  }, []);
  return (
    <div className="os">
      <div className="menubar">
        <Monitor size={19} />
        NahdaOS
        <span>
          / Projects ·{" "}
          {
            projects.filter(
              (p) => filter === "All" || p.groups.includes(filter),
            ).length
          }
        </span>
        <Wifi size={17} />
        <time>{time}</time>
      </div>
      <div className="finder" inert={!!current}>
        <div className="tabs">
          {categories.map((group) => (
            <button
              key={group}
              aria-pressed={filter === group}
              onClick={() => {
                choose(group);
                cue("select");
              }}
            >
              {group}
            </button>
          ))}
        </div>
        <div className="folders">
          {projects.map((p, i) => {
            if (filter !== "All" && !p.groups.includes(filter)) return null;
            const Icon = symbols[i];
            return (
              <a
                key={p.id}
                href={"#project/" + p.id}
                onClick={() => cue("folder")}
              >
                <div style={{ color: colors[i] }}>
                  <svg
                    viewBox="0 0 96 74"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 63V10Q4 3 11 3H34Q38 3 41 7L46 13H85Q92 13 92 20V63Z"
                      opacity=".76"
                    />
                    <rect
                      x="10"
                      y="17"
                      width="76"
                      height="32"
                      rx="5"
                      fill="white"
                    />
                    <path d="M2 29Q1 21 10 21H86Q95 21 94 29L90 63Q89 71 82 71H14Q6 71 6 63Z" />
                    <path
                      d="M5 28H92L89 41Q50 62 7 59Z"
                      fill="white"
                      opacity=".19"
                    />
                  </svg>
                  <Icon />
                </div>
                {p.title}
                {p.id === "winterguard" && <small>Current Project</small>}
              </a>
            );
          })}
        </div>
      </div>
      {current && (
        <section className="window" key={current.id}>
          <div className="windowbar">
            <a href="#projects">
              <ArrowLeft size={17} /> Projects
            </a>
            <a href="#projects" aria-label="Close project">
              <X size={18} />
            </a>
          </div>
          <h2>{current.title}</h2>
          <p>{current.summary}</p>
          <CaseStudy project={current} />
        </section>
      )}
    </div>
  );
}
