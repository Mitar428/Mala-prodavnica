"use client";

export default function Greska({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-2xl font-bold">Nešto nije u redu</h1>
      <p className="mt-2">Podaci trenutno nisu dostupni.</p>
      <button
        onClick={() => reset()}
        className="mt-4 rounded bg-black px-4 py-2 text-white"
      >
        Pokušaj ponovo
      </button>
    </main>
  );
}