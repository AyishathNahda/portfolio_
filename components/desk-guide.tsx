import {
  useEffectEvent,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { cue } from "@/lib/sound";
import type { Item } from "./room";

const steps = [
  { id: "projects", text: "This is where she keeps all her projects!" },
  { id: "about", text: "Curious about Nahda? Start here." },
  { id: "skills", text: "Her developer toolkit lives right here!" },
  { id: "resume", text: "And if you're hiring, you'll definitely want this!" },
  { id: null, text: "That's it! Go explore. I'll be right here." },
] as const;
const thoughts: Partial<Record<Item, string>> = {
  projects: "Want to see what she’s built?",
  about: "There’s a story in there.",
  skills: "Python, AI, data and a little bit of everything!",
  resume: "Three resumes. She’s prepared!",
  achievements: "She’s been busy outside the classroom too!",
  contact: "Say hello! She’d love to hear from you.",
};
export function useDeskGuide(
  scene: RefObject<HTMLDivElement | null>,
  bot: RefObject<HTMLButtonElement | null>,
) {
  const [step, setStep] = useState<number | null>(null);
  const [hints, mark] = useState(true);
  const [quiet, soften] = useState(false);
  const [thought, think] = useState("");
  const seen = useRef(false);
  const hover = useRef(0),
    expiry = useRef(0),
    cooldown = useRef(0);
  const target = step === null || step < 0 ? null : steps[step]?.id;
  function clearHover() {
    clearTimeout(hover.current);
    clearTimeout(expiry.current);
    think("");
  }
  function dismiss() {
    setStep(null);
    clearHover();
    try {
      localStorage.setItem("desk-tour", "done");
    } catch {}
    seen.current = true;
  }
  const finish = useEffectEvent(dismiss);
  function interact() {
    soften(true);
    dismiss();
  }
  function visit(key: string) {
    clearHover();
    let done = seen.current;
    try {
      done ||= localStorage.getItem("desk-tour") === "done";
      mark(localStorage.getItem("desk-hints") !== "off");
    } catch {}
    if (key === "desk" && !done) setStep(-1);
    else if (key && key !== "desk") {
      soften(true);
      setStep(null);
    } else setStep(null);
  }
  function toggleHints() {
    const show = !hints;
    mark(show);
    soften(false);
    try {
      localStorage.setItem("desk-hints", show ? "on" : "off");
    } catch {}
  }
  function replay() {
    clearHover();
    setStep(0);
  }
  function look(id: Item | null) {
    clearHover();
    if (!id || step !== null || Date.now() < cooldown.current) return;
    const text = thoughts[id];
    if (!text) return;
    hover.current = window.setTimeout(() => {
      think(text);
      cooldown.current = Date.now() + 7800;
      expiry.current = window.setTimeout(() => think(""), 2550);
    }, 950);
  }
  useEffect(
    () => () => {
      clearTimeout(hover.current);
      clearTimeout(expiry.current);
    },
    [],
  );
  useEffect(() => {
    if (step === null || step < 0) return;
    const el = scene.current!,
      robot = bot.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const object = target
      ? el.querySelector<HTMLElement>('[data-item="' + target + '"]')
      : null;
    function move() {
      const center = object
        ? object.offsetLeft + object.offsetWidth / 2
        : el.scrollWidth / 2;
      const pan = Math.max(
        0,
        Math.min(el.scrollWidth - el.clientWidth, center - el.clientWidth / 2),
      );
      el.scrollTo({ left: pan, behavior: reduced ? "instant" : "smooth" });
      if (!object) return;
      const x = center - pan;
      const side =
        target === "projects" ? -0.34 : target === "resume" ? -0.32 : 0.25;
      const dx = Math.max(
        58,
        Math.min(innerWidth - 58, x + object.offsetWidth * side),
      );
      const dy =
        object.offsetTop +
        (target === "projects"
          ? object.offsetHeight * 0.52
          : -robot.offsetHeight * 0.64);
      robot.style.setProperty("--visit-x", dx + "px");
      robot.style.setProperty("--visit-y", dy + "px");
    }
    move();
    window.addEventListener("resize", move);
    const timer = window.setTimeout(
      () => {
        if (step === steps.length - 1) finish();
        else setStep(step + 1);
      },
      step === steps.length - 1 ? 2600 : 3250,
    );
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", move);
    };
  }, [step, target, scene, bot]);
  const bubble =
    step === null ? null : (
      <aside
        className={"tour " + (step < 0 ? "offer" : "")}
        aria-label="Byte’s workspace tour"
      >
        <div aria-live="polite">
          {step < 0 ? (
            <>
              <strong>Welcome to Nahda’s little workspace!</strong>
              <p>Click around to discover what she’s been building.</p>
            </>
          ) : (
            <p>{steps[step].text}</p>
          )}
        </div>
        <div className="tour-actions">
          {step < 0 ? (
            <>
              <button
                onClick={() => {
                  cue("chirp");
                  replay();
                }}
              >
                Show me around
              </button>
              <button onClick={dismiss}>I’ll explore myself</button>
            </>
          ) : (
            <>
              {target && <small>{step + 1} / 4</small>}
              <button onClick={dismiss}>{target ? "Skip Tour" : "Done"}</button>
            </>
          )}
        </div>
      </aside>
    );
  return {
    step,
    target,
    hints,
    quiet,
    thought,
    bubble,
    toggleHints,
    visit,
    interact,
    dismiss,
    replay,
    look,
  };
}
