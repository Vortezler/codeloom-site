import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import scheduleData from '../data/schedule.json'
import type { ScheduleSemester } from '../types'

const schedule = scheduleData as { schoolYear: string; semesters: ScheduleSemester[] }

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="border border-border bg-surface px-6 py-12 text-center sm:px-10">
        <p className="font-mono text-sm uppercase tracking-widest text-accent">
          Jones Middle School · Python, AI &amp; Machine Learning
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Codeloom</h1>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-text-muted">
          Codeloom is Jones Middle School's Python, AI, and Machine Learning program. We meet on the 2nd and 4th Tuesday of every month to build
          real projects, learn core programming concepts, and level up together — no experience required.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/curriculum"
            className="bg-accent px-5 py-2.5 font-semibold text-bg transition-colors hover:bg-accent-hover"
          >
            View the Curriculum
          </Link>
          <Link
            to="/practice"
            className="border border-border bg-surface-raised px-5 py-2.5 font-semibold text-text transition-colors hover:border-border-hover"
          >
            Start Practicing
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <InfoCard
          label="Meeting cadence"
          value="2nd & 4th Tuesdays"
          detail="Of every month. December and May are usually cut short due to final exams and school holidays."
        />
        <InfoCard
          label="Club registration fee"
          value="$30 one-time"
          detail={
            <>
              <span className="block">Covers snacks &amp; materials for the year.</span>
              <span className="mt-1 block">Club T-shirt included.</span>
            </>
          }
        />
        <div className="border border-border bg-surface p-5">
          <p className="text-2xl font-bold text-teal">Please reach out!</p>
          <p className="mt-2 text-sm text-text-muted">Feel free to email us directly:</p>
          <a href="mailto:codeloomms@gmail.com" className="text-sm text-text-muted hover:text-text">
            codeloomms@gmail.com
          </a>
          <p className="mt-2 text-sm text-text-muted">Or Email our advisor:</p>
          <a href="mailto:DeAnn.Rischar@gcpsk12.org" className="text-sm text-text-muted hover:text-text">
            DeAnn.Rischar@gcpsk12.org
          </a>
        </div>
      </section>

      <section className="border border-border bg-surface p-6 sm:p-8">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-xl font-bold">Meeting schedule</h2>
          <span className="text-sm text-text-muted">{schedule.schoolYear}</span>
        </div>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {schedule.semesters.map((semester) => (
            <div key={semester.name}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-text-muted">
                {semester.name} · {semester.year}
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm">
                {semester.meetings.map((meeting) => (
                  <li key={meeting.date} className="flex items-baseline justify-between gap-3">
                    <span className="text-text">{meeting.date}</span>
                    {meeting.label && <span className="text-teal">{meeting.label}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border border-border bg-surface p-6 sm:p-8">
        <h2 className="text-xl font-bold">Join Anytime</h2>
        <p className="mt-2 text-text-muted">
          Codeloom welcomes all skill levels. The curriculum and teaching style are specifically designed to adapt
          to varying levels of experience and account for gaps, so no one is left behind and no one is held back.
          Pre-built starter code, concept refreshers, and mentor support mean a first-time programmer and a
          returning member can sit side by side and both leave having learned something.
        </p>
        <p className="mt-3 text-text-muted">
          New members are welcome to join at any point in the year — they are still required to pay club dues. Joining right at the
          start is the easiest way in with no experience at all; because the curriculum moves quickly, members
          joining partway through the year should already have some basic Python experience to keep pace with the
          group.
        </p>
        <p className="mt-4">
          <Link to="/about" className="font-medium text-accent hover:text-accent-hover">
            Learn more about how the club works →
          </Link>
        </p>
      </section>
    </div>
  )
}

function InfoCard({ label, value, detail }: { label: string; value: string; detail: ReactNode }) {
  return (
    <div className="border border-border bg-surface p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold text-teal">{value}</p>
      <p className="mt-1 text-sm text-text-muted">{detail}</p>
    </div>
  )
}
