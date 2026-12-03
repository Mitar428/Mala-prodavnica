import Image from "next/image";
import Link from "next/link";
import type { Proizvod } from "@/lib/api";

export default function ProizvodKartica({ proizvod }: { proizvod: Proizvod }) {
  return (
    <Link
      href={`/proizvodi/${proizvod.id}`}
      className="block rounded-lg border p-4 transition hover:shadow-md"
    >
      <Image
        src={proizvod.thumbnail}
        alt={proizvod.title}
        width={300}
        height={300}
        className="h-48 w-full object-contain"
      />
      <h2 className="mt-2 font-semibold">{proizvod.title}</h2>
      <p className="text-sm text-gray-500">Ocena: {proizvod.rating}</p>
      <p className="font-bold">${proizvod.price}</p>
    </Link>
  );
}