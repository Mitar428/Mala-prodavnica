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
    <main className="sadrzaj">
      <section className="baner">
        <h1>Pronađi proizvod</h1>
        <p>Pretraži test katalog i otvori detalje svakog proizvoda.</p>
        <form action="/" method="GET" className="forma">
          <input
            type="text"
            name="q"
            defaultValue={q ?? ""}
            placeholder="Pretraži proizvode..."
          />
          {category && <input type="hidden" name="category" value={category} />}
          <select name="sort" defaultValue={sort ?? ""}>
            <option value="">Sortiraj</option>
            <option value="price-asc">Cena rastuće</option>
            <option value="price-desc">Cena opadajuće</option>
            <option value="rating-desc">Ocena</option>
          </select>
          <button type="submit" className="dugme">
            Traži
          </button>
        </form>
      </section>

      <div className="kategorije">
        <Link
          href={napraviUrl({ q, sort })}
          className={`pilula ${!category ? "aktivna" : ""}`}
        >
          Sve
        </Link>
        {kategorije.map((k) => (
          <Link
            key={k.slug}
            href={napraviUrl({ q, sort, category: k.slug })}
            className={`pilula ${category === k.slug ? "aktivna" : ""}`}
          >
            {k.name}
          </Link>
        ))}
      </div>

      {q && (
        <p className="rezultati">
          Rezultati za: <strong>{q}</strong>
        </p>
      )}

      {proizvodi.length === 0 ? (
        <div className="prazno">
          <p>
            <strong>Nema rezultata.</strong>
          </p>
          <p>Probaj drugi pojam.</p>
        </div>
      ) : (
        <div className="mreza">
          {proizvodi.map((proizvod) => (
            <ProizvodKartica key={proizvod.id} proizvod={proizvod} />
          ))}
        </div>
      )}
    </main>
  );
}