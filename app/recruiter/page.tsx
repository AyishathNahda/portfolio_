import { Recruiter } from "@/components/portfolio";
import Link from "next/link";
export default function RecruiterPage() {
  return (
    <main className="paper quick">
      <nav>
        <Link href="/#desk">← Workspace</Link>
        <a href="#projects">Projects</a>
        <a href="#resume">Résumés</a>
        <a href="#skills">Skills</a>
      </nav>
      <Recruiter />
    </main>
  );
}
