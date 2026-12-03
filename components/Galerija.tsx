"use client";

import Image from "next/image";
import { useState } from "react";

export default function Galerija({
  slike,
  naslov,
}: {
  slike: string[];
  naslov: string;
}) {
  const [aktivna, setAktivna] = useState(0);

  return (
    <div>
      <Image
        src={slike[aktivna]}
        alt={naslov}
        width={500}
        height={500}
        className="h-96 w-full rounded-lg border object-contain"
      />
      <div className="mt-2 flex gap-2">
        {slike.map((slika, i) => (
          <button
            key={slika}
            onClick={() => setAktivna(i)}
            className={`rounded border p-1 ${
              i === aktivna ? "border-black" : "border-gray-300"
            }`}
          >
            <Image
              src={slika}
              alt={`${naslov} ${i + 1}`}
              width={64}
              height={64}
              className="h-16 w-16 object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}