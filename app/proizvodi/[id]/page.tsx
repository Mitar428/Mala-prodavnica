import Link from "next/link";
import { notFound } from "next/navigation";
import Galerija from "@/components/Galerija";
import { cenaSaPopustom, dohvatiProizvod } from "@/lib/api";

export default async function StranicaProizvoda({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const brojId = Number(id);

  if (Number.isNaN(brojId)) {
    notFound();
  }

  const proizvod = await dohvatiProizvod(brojId);

  if (!proizvod) {
    notFound();
  }

  const novaCena = cenaSaPopustom(proizvod.price, proizvod.discountPercentage);

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Link href="/" className="text-blue-600 hover:underline">
        &lt; Nazad na listu
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <Galerija slike={proizvod.images} naslov={proizvod.title} />

        <div>
          <h1 className="text-3xl font-bold">{proizvod.title}</h1>
          <p className="text-gray-500">
            {proizvod.brand ? `${proizvod.brand}, ` : ""}
            {proizvod.category}
          </p>
          <p className="mt-4">
            <span className="text-gray-500 line-through">
              ${proizvod.price.toFixed(2)}
            </span>{" "}
            <span className="text-sm text-red-600">
              -{proizvod.discountPercentage}%
            </span>
          </p>
          <p className="text-2xl font-bold">${novaCena.toFixed(2)}</p>
          <p className="mt-2">
            Ocena: {proizvod.rating} | Na stanju: {proizvod.stock}
          </p>
          <p className="mt-4">{proizvod.description}</p>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="mb-2 text-xl font-semibold">Recenzije</h2>
        <ul className="space-y-2">
          {proizvod.reviews.slice(0, 3).map((r, i) => (
            <li key={i}>
              <strong>{r.reviewerName}</strong>: {r.comment} ({r.rating}/5)
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}