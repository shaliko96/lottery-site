"use client";

import { FormEvent, useState } from "react";

type RegisterResponse = {
  message: string;
};

export default function Home() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);
    setError(null);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName }),
      });

      const data = (await response.json()) as RegisterResponse;

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      setFeedback(data.message);
      setFirstName("");
      setLastName("");
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-5 py-10">
      <section className="glass-card rounded-3xl p-6">
        <p className="text-sm uppercase tracking-[0.25em] text-indigo-200">
          Lucky Draw Festival
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-white">
          Join the lottery and win big prizes
        </h1>
        <p className="mt-3 text-sm leading-6 text-indigo-100/90">
          Enter your first and last name. Winners are selected live by the
          organizer.
        </p>

        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <label className="block">
            <span className="mb-1.5 block text-sm text-indigo-100">
              First Name
            </span>
            <input
              required
              maxLength={60}
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-indigo-100/60 focus:border-yellow-300 focus:outline-none"
              placeholder="Jane"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm text-indigo-100">
              Last Name
            </span>
            <input
              required
              maxLength={60}
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-indigo-100/60 focus:border-yellow-300 focus:outline-none"
              placeholder="Doe"
            />
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="lottery-glow mt-2 w-full rounded-2xl bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-300 px-4 py-3 text-base font-bold text-slate-900 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Submitting..." : "Enter Lottery"}
          </button>
        </form>

        {feedback ? (
          <p className="mt-4 rounded-xl bg-emerald-500/20 px-4 py-3 text-sm text-emerald-100">
            {feedback}
          </p>
        ) : null}

        {error ? (
          <p className="mt-4 rounded-xl bg-red-500/20 px-4 py-3 text-sm text-red-100">
            {error}
          </p>
        ) : null}

        <a
          href="/organizer"
          className="mt-6 inline-block text-sm text-indigo-100 underline underline-offset-4"
        >
          Organizer dashboard
        </a>
      </section>
    </main>
  );
}
