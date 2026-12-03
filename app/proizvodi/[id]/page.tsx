import Link from "next/link";
import ProizvodKartica from "@/components/proizvodiKartica";
import {
  dohvatiKategorije,
  dohvatiProizvode,
  dohvatiProizvodeKategorije,
  pretraziProizvode,
  sortiraj,
} from "@/lib/api";

type Parametri = {
  q?: string;
  category?: string;
  sort?: string;
};

function napraviUrl(parametri: Parametri): string {
  const p = new URLSearchParams();
  if (parametri.q) p.set("q", parametri.q);
  if (parametri.category) p.set("category", parametri.category);
  if (parametri.sort) p.set("sort", parametri.sort);
  const tekst = p.toString();
  return tekst ? `/?${tekst}` : "/";
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Parametri>;
}) {
  const { q, category, sort } = await searchParams;

  const [kategorije, osnovni] = await Promise.all([
    dohvatiKategorije(),
    q
      ? pretraziProizvode(q)
      : category
        ? dohvatiProizvodeKategorije(category)
        : dohvatiProizvode(),
  ]);

  const filtrirani =
    q && category ? osnovni.filter((p) => p.category === category) : osnovni;
  const proizvodi = sortiraj(filtrirani, sort);

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Mala prodavnica</h1>

      <form action="/" method="GET" className="mb-4 flex flex-wrap gap-2">
        <input
          type="text"
          name="q"
          defaultValue={q ?? ""}
          placeholder="Pretraži proizvode..."
          className="flex-1 rounded border px-3 py-2"
        />
        {category && <input type="hidden" name="category" value={category} />}
        <select
          name="sort"
          defaultValue={sort ?? ""}
          className="rounded border px-3 py-2"
        >
          <option value="">Sortiraj</option>
          <option value="price-asc">Cena rastuće</option>
          <option value="price-desc">Cena opadajuće</option>
          <option value="rating-desc">Ocena</option>
        </select>
        <button
          type="submit"
          className="rounded bg-black px-4 py-2 text-white"
        >
          Traži
        </button>
      </form>

      <div className="mb-6 flex flex-wrap gap-2">
        <Link
          href={napraviUrl({ q, sort })}
          className={`rounded border px-3 py-1 text-sm ${
            !category ? "bg-black text-white" : ""
          }`}
        >
          Sve
        </Link>
        {kategorije.map((k) => (
          <Link
            key={k.slug}
            href={napraviUrl({ q, sort, category: k.slug })}
            className={`rounded border px-3 py-1 text-sm ${
              category === k.slug ? "bg-black text-white" : ""
            }`}
          >
            {k.name}
          </Link>
        ))}
      </div>

      {q && <p className="mb-4">Rezultati za: {q}</p>}

      {proizvodi.length === 0 ? (
        <p>Nema rezultata.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {proizvodi.map((proizvod) => (
            <ProizvodKartica key={proizvod.id} proizvod={proizvod} />
          ))}
        </div>
      )}
    </main>
  );
}