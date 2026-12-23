import type { CSSProperties } from "react";
import { labels } from "./portfolio";

export const objects = {
  projects: [31, 30, 36, 33],
  about: [7, 73, 13, 15],
  skills: [34, 72, 23, 10],
  education: [83, 5, 17, 57],
  achievements: [45, 2, 28, 28],
  resume: [76, 72, 16, 12],
  contact: [68, 73, 7.5, 9],
  window: [6, 2, 22, 41],
  headphones: [74.5, 46, 8, 23],
  coffee: [22, 70, 7.4, 12],
  cat: [4, 44, 13, 11],
  lamp: [70, 26, 10, 16],
  keys: [51, 73, 5, 4],
} as const;
export type Item = keyof typeof objects;
const names = {
  ...labels,
  window: "Switch day / night",
  headphones: "Garden ambience",
  coffee: "Coffee break",
  cat: "Wake the cat",
  lamp: "Desk light",
  keys: "Tap the keys",
};
const notes: Partial<Record<Item, string>> = {
  projects: "Explore my projects",
  about: "Get to know me",
  resume: "Grab my resume",
  skills: "My skills",
  contact: "Let’s connect",
  education: "Education & certificates",
  achievements: "Leadership & achievements",
};
function Note({ id }: { id: Item }) {
  const reverse = id === "resume";
  return (
    <b className="note">
      {notes[id]}
      <svg
        aria-hidden="true"
        viewBox="0 0 86 46"
        style={{ transform: reverse ? "scaleX(-1)" : undefined }}
      >
        <path d="M4 4C15 30 40 38 76 28M62 20Q70 26 79 27Q73 34 69 42" />
      </svg>
    </b>
  );
}
type Props = {
  tour: Item | null;
  look: (id: Item | null) => void;
  active: Item | null;
  disabled: boolean;
  hints: boolean;
  lit: boolean;
  ambient: boolean;
  stretch: boolean;
  choose: (id: Item) => void;
};
export function Room({
  tour,
  look,
  active,
  disabled,
  hints,
  lit,
  ambient,
  stretch,
  choose,
}: Props) {
  return (
    <div
      className={
        "room " +
        (hints ? "marked " : "") +
        (lit ? "lit " : "") +
        (active === "projects" ? "power" : "")
      }
    >
      <div className="moonlight" />
      <div className="lampglow" />
      <div className="foliage" />
      <div className="screen">
        <span>NahdaOS</span>
      </div>
      {stretch && <div className="stretch" />}
      {!stretch && <div className="catblink" aria-hidden="true" />}
      <div className="steam">
        <i />
        <i />
        <i />
      </div>
      <div className="flies">
        {Array.from({ length: 10 }, (_, i) => (
          <i
            key={i}
            style={{
              left: 10 + ((i * 17) % 15) + "%",
              top: 11 + ((i * 31) % 34) + "%",
              animationDelay: -i * 0.76 + "s",
            }}
          />
        ))}
      </div>
      {(Object.keys(objects) as Item[]).map((id) => {
        const [x, y, w, h] = objects[id];
        return (
          <button
            key={id}
            type="button"
            data-item={id}
            className={
              "spot " +
              (id === active ? "active" : "") +
              (id === tour ? " featured" : "") +
              (notes[id] ? " destination" : "")
            }
            aria-label={names[id]}
            aria-pressed={
              id === "lamp" ? lit : id === "headphones" ? ambient : undefined
            }
            style={
              {
                left: x + "%",
                top: y + "%",
                width: w + "%",
                height: h + "%",
                "--tip": y < 10 ? "70%" : "-32px",
              } as CSSProperties
            }
            disabled={disabled}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") look(id);
            }}
            onPointerLeave={() => look(null)}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) look(id);
            }}
            onBlur={() => look(null)}
            onClick={() => choose(id)}
          >
            <span>{notes[id] || names[id]}</span>
            {notes[id] && <i className="point" aria-hidden="true" />}
            {hints &&
              ["projects", "about", "resume", "skills"].includes(id) && (
                <Note id={id} />
              )}
          </button>
        );
      })}
    </div>
  );
}
