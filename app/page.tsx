"use client";
import {
  useEffectEvent,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  BriefcaseBusiness,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Menu,
  X,
  Scan,
  Heart,
  CircleHelp,
} from "lucide-react";
import { Byte } from "@/components/byte";
import { Room, type Item } from "@/components/room";
import { Desktop } from "@/components/destination";
import { labels, Panel } from "@/components/portfolio";
import { useDeskGuide } from "@/components/desk-guide";
import {
  greet,
  prepareHello,
  cue,
  soundOn,
  muteHidden,
  garden,
} from "@/lib/sound";
import { name, projects } from "@/lib/portfolio";
import "./workspace.css";
import "@fontsource-variable/caveat/index.css";
import "./hints.css";

type Page = keyof typeof labels;
type Stage = "loading" | "intro" | "entering" | "desk";
const pages = Object.keys(labels) as Page[];
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function parse() {
  const key = location.hash.slice(1);
  if (key === "universe" || key === "world") return "desk";
  if (key === "work" || key === "ai") return "projects";
  if (key === "about-me") return "about";
  return key === "desk" ||
    Object.hasOwn(labels, key) ||
    projects.some((p) => "project/" + p.id === key)
    ? key
    : "";
}
export default function Workspace() {
  const [stage, setStage] = useState<Stage>("loading");
  const [route, setRoute] = useState("");
  const [active, fly] = useState<Item | null>(null);
  const [happy, smile] = useState(false);
  const [menu, showMenu] = useState(false);
  const [audio, toggle] = useState(false);
  const [ambient, listen] = useState(false);
  const [lamp, light] = useState(false);
  const [stretch, setStretch] = useState(false);
  const [sleep, nap] = useState(false);
  const [dizzy, spin] = useState(false);
  const [hearts, love] = useState(0);
  const [message, say] = useState("");
  const { resolvedTheme, setTheme } = useTheme();
  const night = resolvedTheme === "dark";
  const intro = stage === "intro",
    entering = stage === "entering",
    desk = stage === "desk",
    loading = stage === "loading";
  const panel = route && route !== "desk";
  const os = route === "projects" || route.startsWith("project/");
  const scene = useRef<HTMLDivElement>(null);
  const bot = useRef<HTMLButtonElement>(null);
  const guide = useDeskGuide(scene, bot);
  const onVisit = useEffectEvent(guide.visit);
  const allowGreeting = useRef(true);
  const smileTimer = useRef(0);
  function reactHello() {
    smile(true);
    clearTimeout(smileTimer.current);
    smileTimer.current = window.setTimeout(() => smile(false), 1120);
  }
  const modal = useRef<HTMLDialogElement>(null);
  const visited = useRef(new Set<string>());
  const clicks = useRef<number[]>([]);
  const presses = useRef<number[]>([]);
  const transition = useRef(0);
  const toast = useRef(0);
  const catTimer = useRef(0);
  const dizzyTimer = useRef(0);
  const soundTimer = useRef(0);
  const lastTarget = useRef<HTMLElement | null>(null);
  function notify(text: string) {
    clearTimeout(toast.current);
    say(text);
    toast.current = window.setTimeout(() => say(""), 2900);
  }
  useEffect(() => {
    let idle = 0,
      closed = false;
    const timers: number[] = [];
    function wake() {
      nap(false);
      clearTimeout(idle);
      idle = window.setTimeout(() => {
        nap(true);
        if (!modal.current?.open) cue("sleepy");
      }, 30000);
    }
    function move(e: PointerEvent) {
      wake();
      if (reduced()) return;
      const rect = bot.current?.getBoundingClientRect();
      if (!rect) return;
      const css = bot.current!.style;
      css.setProperty(
        "--x",
        Math.max(
          -8,
          Math.min(8, (e.clientX - rect.left - rect.width / 2) / 24),
        ) + "px",
      );
      css.setProperty(
        "--y",
        Math.max(
          -6,
          Math.min(6, (e.clientY - rect.top - rect.height / 2) / 24),
        ) + "px",
      );
    }
    function sync() {
      clearTimeout(transition.current);
      clearTimeout(soundTimer.current);
      say("");
      const key = parse();
      onVisit(key);
      if (!key) {
        timers.push(window.setTimeout(reactHello, 280));
        if (allowGreeting.current) greet(reactHello);
      }
      setRoute(key);
      setStage(key ? "desk" : "intro");
      showMenu(false);
      fly(null);
      try {
        sessionStorage.setItem("desk-ready", "yes");
      } catch {}
      const page = key.startsWith("project/") ? "projects" : key;
      if (Object.hasOwn(labels, page) && !visited.current.has(page)) {
        visited.current.add(page);
        if (visited.current.size === pages.length)
          notify("You've officially explored Nahda's entire desk!");
      }
    }
    function center() {
      const el = scene.current;
      if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    }
    center();
    wake();
    let seen = false;
    try {
      allowGreeting.current = localStorage.getItem("desk-audio") !== "no";
    } catch {}
    if (allowGreeting.current) prepareHello();
    try {
      seen = !!sessionStorage.getItem("desk-ready");
    } catch {}
    timers.push(
      window.setTimeout(() => {
        try {
          toggle(allowGreeting.current);
        } catch {}
        light(document.documentElement.classList.contains("dark"));
      }, 0),
    );
    if (location.hash || seen || reduced())
      timers.push(window.setTimeout(sync, 0));
    else {
      const image = new Image();
      image.src = document.documentElement.classList.contains("dark")
        ? "/moonlight.webp"
        : "/office.webp";
      let finished = false;
      function ready() {
        if (closed || finished || location.hash) return;
        finished = true;
        sync();
      }
      const pause = new Promise<void>((resolve) =>
        timers.push(window.setTimeout(resolve, 1500)),
      );
      void Promise.all([
        pause,
        Promise.allSettled([image.decode(), document.fonts.ready]),
      ]).then(ready);
      timers.push(window.setTimeout(ready, 2700));
    }
    window.addEventListener("hashchange", sync);
    window.addEventListener("resize", center);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", wake);
    window.addEventListener("keydown", wake);
    document.addEventListener("visibilitychange", muteHidden);
    return () => {
      closed = true;
      [
        ...timers,
        idle,
        smileTimer.current,
        transition.current,
        soundTimer.current,
        dizzyTimer.current,
        catTimer.current,
        toast.current,
      ].forEach(clearTimeout);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("resize", center);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
      document.removeEventListener("visibilitychange", muteHidden);
      soundOn(false);
    };
  }, []);
  useEffect(() => {
    const dialog = modal.current!;
    if (panel) {
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
      dialog
        .querySelector<HTMLElement>(".windowbar a,.exit")
        ?.focus({ preventScroll: true });
    } else if (dialog.open) {
      dialog.close();
      lastTarget.current?.focus({ preventScroll: true });
    }
  }, [panel, route]);
  function enter() {
    if (!intro) return;
    if (audio) greet(reactHello);
    cue("wake");
    if (reduced()) {
      location.hash = "desk";
      return;
    }
    setStage("entering");
    transition.current = window.setTimeout(() => {
      cue("land");
      location.hash = "desk";
    }, 1170);
  }
  function pressByte(e: MouseEvent) {
    if (intro) {
      enter();
      return;
    }
    if (!desk) return;
    if (guide.step !== null) guide.interact();
    const r = bot.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width,
      y = (e.clientY - r.top) / r.height;
    if (x > 0.43 && x < 0.58 && y > 0.59 && y < 0.76) {
      love((v) => v + 1);
    }
    clicks.current = clicks.current
      .filter((n) => Date.now() - n < 3200)
      .concat(Date.now());
    if (clicks.current.length < 5) cue("chirp");
    if (clicks.current.length >= 5) {
      clicks.current = [];
      spin(true);
      cue("giggle");
      soundTimer.current = window.setTimeout(() => cue("giggle"), 145);
      notify("Hey! I'm trying to be professional here.");
      clearTimeout(dizzyTimer.current);
      dizzyTimer.current = window.setTimeout(() => spin(false), 1600);
    } else if (!(x > 0.43 && x < 0.58 && y > 0.59 && y < 0.76))
      notify("Try the monitor, journal or keyboard.");
  }
  function sound(value: boolean) {
    allowGreeting.current = value;
    soundOn(value);
    toggle(value);
    try {
      localStorage.setItem("desk-audio", value ? "yes" : "no");
    } catch {}
    if (!value) listen(false);
    else if (intro) greet(reactHello);
    else soundTimer.current = window.setTimeout(() => cue("chirp"), 80);
  }
  function changeDay() {
    setTheme(night ? "light" : "dark");
    light(!night);
    cue("select");
  }
  function choose(id: Item) {
    if (active || !desk || panel) return;
    guide.interact();
    const target = scene.current!.querySelector<HTMLElement>(
      '[data-item="' + id + '"]',
    )!;
    const from = bot.current!.getBoundingClientRect(),
      to = target.getBoundingClientRect();
    lastTarget.current = target;
    fly(id);
    showMenu(false);
    if (id === "headphones" && !audio) sound(true);
    const dx =
      to.left +
      to.width * (id === "projects" ? 0.88 : 0.5) -
      from.left -
      from.width / 2;
    const dy =
      to.top +
      to.height * (id === "projects" ? 0.89 : 0.35) -
      from.top -
      from.height / 2;
    const x = Math.max(
      -from.left + 5,
      Math.min(innerWidth - from.right - 5, dx),
    );
    const y = Math.max(
      -from.top + 5,
      Math.min(innerHeight - from.bottom - 5, dy),
    );
    const duration = reduced()
      ? 0
      : id === "projects"
        ? 1510
        : id === "keys"
          ? 135
          : 890;
    if (duration && id !== "keys") {
      const end = "translate(" + x + "px," + y + "px) scale(.77)";
      bot.current!.animate(
        [
          { transform: "none" },
          {
            transform:
              "translate(" +
              x * 0.46 +
              "px," +
              (y * 0.5 - 45) +
              "px) rotate(" +
              (x > 0 ? 12 : -12) +
              "deg)",
            offset: 0.24,
          },
          { transform: end, offset: 0.49 },
          { transform: end + " rotate(-11deg)", offset: 0.67 },
          { transform: end, offset: 0.8 },
          { transform: "none" },
        ],
        { duration, easing: "ease-in-out" },
      );
    }
    if (id === "projects") {
      cue("power");
      soundTimer.current = window.setTimeout(
        () => cue("startup"),
        duration * 0.53,
      );
    } else cue(id === "keys" || id === "skills" ? "key" : "flight");
    transition.current = window.setTimeout(() => {
      fly(null);
      if (Object.hasOwn(labels, id)) {
        if (["about", "education"].includes(id)) cue("paper");
        if (id === "resume") cue("confirm");
        if (id === "achievements") cue("award");
        location.hash = id;
        return;
      }
      if (id === "window") changeDay();
      if (id === "lamp") {
        light(!lamp);
        cue("select");
      }
      if (id === "headphones") {
        garden(!ambient);
        listen(!ambient);
        notify(ambient ? "Garden sounds off" : "Garden sounds on");
      }
      if (id === "coffee") notify("98% coffee. 2% debugging.");
      if (id === "cat") {
        cue("meow");
        setStretch(true);
        clearTimeout(catTimer.current);
        catTimer.current = window.setTimeout(() => setStretch(false), 2200);
      }
      if (id === "keys") {
        presses.current = presses.current
          .filter((n) => Date.now() - n < 3000)
          .concat(Date.now());
        if (presses.current.length >= 3) {
          notify("Someone's applying for my job...");
          presses.current = [];
        }
      }
    }, duration);
  }
  function back() {
    location.hash = route.startsWith("project/") ? "projects" : "desk";
  }
  return (
    <main
      className={
        "workspace " +
        stage +
        (active === "projects" ? " bootup" : "") +
        (guide.target ? " touring" : "") +
        (guide.step !== null ? " guiding" : "") +
        (guide.quiet ? " explored" : "")
      }
      onPointerDownCapture={() => {
        if (audio) soundOn(true);
      }}
      onKeyDownCapture={(e) => {
        if (audio) soundOn(true);
        if (e.key === "Escape") {
          showMenu(false);
          if (guide.step !== null) guide.dismiss();
        }
      }}
      onClickCapture={(e) => {
        if ((e.target as HTMLElement).closest("a")) {
          if (guide.step !== null) guide.interact();
          cue("select");
          showMenu(false);
        }
      }}
    >
      <div className="viewport" ref={scene} inert={!desk || !!panel}>
        <Room
          active={active}
          disabled={!desk}
          hints={desk && guide.hints}
          tour={guide.target}
          look={guide.look}
          lit={lamp}
          ambient={ambient}
          stretch={stretch}
          choose={choose}
        />
      </div>
      {loading && (
        <div className="loader" role="status" aria-label="Loading workspace">
          <i />
        </div>
      )}
      <div className="veil" />
      {desk && (
        <header className="controls">
          <div className="toolbar">
            <button
              onClick={() => {
                guide.interact();
                showMenu(!menu);
              }}
              aria-label="Sections"
              aria-expanded={menu}
            >
              <Menu size={18} />
              {name}
            </button>
            <a href="#projects">Projects</a>
            <a href="#resume">Résumés</a>
            <a href="#contact">Contact</a>
          </div>
          <Link className="pill" href="/recruiter">
            <BriefcaseBusiness size={17} />
            Recruiter Mode
          </Link>
          {menu && (
            <nav>
              {pages.map((p) => (
                <a key={p} href={"#" + p}>
                  {labels[p]}
                </a>
              ))}
              <a href="#">Meet Byte</a>
            </nav>
          )}
        </header>
      )}
      <button
        className={
          "bot " +
          (happy ? "greeting " : "") +
          (sleep ? "asleep " : "") +
          (dizzy ? "dizzy" : "")
        }
        disabled={loading || entering}
        ref={bot}
        aria-label={intro ? "Show me around with Byte" : "Say hello to Byte"}
        onClick={pressByte}
      >
        <Byte happy={happy || entering || !!active || dizzy} curious={intro} />
        {sleep && <span className="zzz">z Z</span>}
        {hearts > 0 && (
          <span className="love" key={hearts}>
            {[0, 1, 2].map((k) => (
              <Heart key={k} fill="#fd6985" />
            ))}
          </span>
        )}
      </button>
      {(intro || entering) && (
        <section className="hello" inert={entering}>
          <h1>
            Psst... hey you!<span aria-hidden="true">✦</span>
          </h1>
          <p>
            I’m <strong>Byte</strong>, Nahda’s little assistant.
            <br />
            Wanna see what she’s been working on?
          </p>
          <div>
            <button onClick={enter}>
              Show me around <ArrowRight size={18} />
            </button>
            <Link href="/recruiter">Recruiter Mode</Link>
          </div>
        </section>
      )}
      {desk && !panel && !menu && guide.bubble}
      {!loading && (
        <footer className="controls">
          {desk && (
            <button
              className="pill"
              onClick={guide.toggleHints}
              aria-pressed={guide.hints}
            >
              <Scan size={18} />
              {guide.hints ? "Hide hints" : "Show hints"}
            </button>
          )}
          {desk && (
            <button
              className="pill help"
              aria-label="Replay tour"
              title="Replay tour"
              disabled={!!active}
              onClick={() => {
                showMenu(false);
                guide.replay();
              }}
            >
              <CircleHelp size={20} />
            </button>
          )}
          <div className="toolbar">
            <button
              onClick={() => sound(!audio)}
              aria-label="Sound"
              aria-pressed={audio}
            >
              {audio ? <Volume2 size={19} /> : <VolumeX size={19} />}Sound{" "}
              {audio ? "on" : "off"}
            </button>
            {desk && (
              <button onClick={changeDay} aria-label="Switch day and night">
                {night ? <Sun size={19} /> : <Moon size={19} />}
              </button>
            )}
          </div>
        </footer>
      )}
      {!panel && (message || (!active && guide.thought)) && (
        <output>{message || guide.thought}</output>
      )}
      <dialog
        ref={modal}
        aria-label={os ? "NahdaOS" : labels[route as Page]}
        onCancel={(e) => {
          e.preventDefault();
          back();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) back();
        }}
      >
        {panel && (
          <div className="paper">
            <nav>
              <a href="#desk">← Desk</a>
              <Link href="/recruiter">Recruiter Mode</Link>
              <button className="exit" aria-label="Close" onClick={back}>
                <X size={19} />
              </button>
            </nav>
            {os ? <Desktop route={route} /> : <Panel route={route as Page} />}
            {message && <output>{message}</output>}
          </div>
        )}
      </dialog>
    </main>
  );
}
