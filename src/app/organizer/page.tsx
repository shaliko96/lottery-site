"use client";

import confetti from "canvas-confetti";
import { FormEvent, useMemo, useState } from "react";

type Participant = {
  id: string;
  first_name: string;
  last_name: string;
  created_at: string;
};

type Winner = {
  id: string;
  first_name: string;
  last_name: string;
};

const organizerHeader = "x-organizer-passcode";

export default function OrganizerPage() {
  const [passcode, setPasscode] = useState("");
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [winners, setWinners] = useState<Winner[]>([]);
  const [winnerCount, setWinnerCount] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const participantCount = useMemo(() => participants.length, [participants]);

  const loadParticipants = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/participants", {
        headers: { [organizerHeader]: passcode },
      });
      const data = (await response.json()) as {
        message?: string;
        participants?: Participant[];
      };

      if (!response.ok || !data.participants) {
        throw new Error(data.message || "Could not load participants.");
      }

      setParticipants(data.participants);
    } catch (loadError) {
      const message =
        loadError instanceof Error ? loadError.message : "Unknown error.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const drawWinners = async () => {
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/draw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          [organizerHeader]: passcode,
        },
        body: JSON.stringify({ count: winnerCount }),
      });

      const data = (await response.json()) as {
        message?: string;
        winners?: Winner[];
      };

      if (!response.ok || !data.winners) {
        throw new Error(data.message || "Could not draw winners.");
      }

      setWinners(data.winners);
      confetti({
        particleCount: 180,
        spread: 110,
        origin: { y: 0.6 },
      });
    } catch (drawError) {
      const message =
        drawError instanceof Error ? drawError.message : "Unknown error.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-8">
      <section className="glass-card rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-200">
              Organizer panel
            </p>
            <h1 className="mt-2 text-3xl font-bold text-white">
              Lottery Control Center
            </h1>
            <p className="mt-2 text-sm text-indigo-100/90">
              Use your private passcode to load all entries and draw winners.
            </p>
          </div>
        </div>

        <form onSubmit={loadParticipants} className="mt-6 flex flex-col gap-3">
          <label className="text-sm text-indigo-100">Organizer passcode</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="password"
              required
              value={passcode}
              onChange={(event) => setPasscode(event.target.value)}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-indigo-100/60 focus:border-yellow-300 focus:outline-none"
              placeholder="Enter your secret passcode"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-2xl bg-indigo-100 px-5 py-3 font-semibold text-indigo-950 transition hover:bg-white disabled:opacity-70"
            >
              {loading ? "Loading..." : "Load entries"}
            </button>
          </div>
        </form>

        {error ? (
          <p className="mt-4 rounded-xl bg-red-500/20 px-4 py-3 text-sm text-red-100">
            {error}
          </p>
        ) : null}

        <div className="mt-8 grid gap-4 md:grid-cols-[1.7fr_1fr]">
          <div className="rounded-2xl border border-white/15 bg-black/20 p-4">
            <h2 className="text-xl font-semibold text-white">
              Participants ({participantCount})
            </h2>

            {participantCount === 0 ? (
              <p className="mt-3 text-sm text-indigo-100/80">
                No names loaded yet.
              </p>
            ) : (
              <ul className="mt-3 max-h-[420px] space-y-2 overflow-y-auto pr-1">
                {participants.map((person) => (
                  <li
                    key={person.id}
                    className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-indigo-50"
                  >
                    <p className="font-medium">
                      {person.first_name} {person.last_name}
                    </p>
                    <p className="text-xs text-indigo-100/70">
                      {new Date(person.created_at).toLocaleString()}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-white/15 bg-black/20 p-4">
            <h2 className="text-xl font-semibold text-white">Draw Winners</h2>
            <label className="mt-3 block text-sm text-indigo-100">
              Number of winners
            </label>
            <input
              min={1}
              max={50}
              type="number"
              value={winnerCount}
              onChange={(event) => setWinnerCount(Number(event.target.value))}
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-white focus:border-yellow-300 focus:outline-none"
            />
            <button
              type="button"
              disabled={loading || participantCount === 0}
              onClick={drawWinners}
              className="lottery-glow mt-4 w-full rounded-xl bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-300 px-4 py-2.5 font-bold text-slate-900 disabled:opacity-70"
            >
              {loading ? "Drawing..." : "Pick random winners"}
            </button>

            <div className="mt-4 space-y-2">
              {winners.map((winner, index) => (
                <div
                  key={winner.id}
                  className="rounded-xl border border-yellow-100/40 bg-yellow-100/20 px-3 py-2 text-sm text-yellow-50"
                >
                  <p className="font-semibold">
                    #{index + 1} {winner.first_name} {winner.last_name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
