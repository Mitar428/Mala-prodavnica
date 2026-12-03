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
    <main className="sadrzaj">
      <Link href="/" className="nazad">
        &larr; Nazad na listu
      </Link>

      <div className="proizvod-kutija">
        <Galerija slike={proizvod.images} naslov={proizvod.title} />

        <div>
          <p className="kategorija">
            {proizvod.brand ? `${proizvod.brand} · ` : ""}
            {proizvod.category}
          </p>
          <h1 className="proizvod-naslov">{proizvod.title}</h1>

          <div className="cene-red">
            <span className="nova-cena">${novaCena.toFixed(2)}</span>
            <span className="stara-cena">${proizvod.price.toFixed(2)}</span>
            <span className="popust">-{proizvod.discountPercentage}%</span>
          </div>

          <div className="meta">
            <span className="ocena">★ {proizvod.rating}</span>
            <span>Na stanju: {proizvod.stock}</span>
          </div>

          <p className="opis">{proizvod.description}</p>
        </div>
      </div>

      <h2 className="recenzije-naslov">Recenzije</h2>
      <ul className="recenzije">
        {proizvod.reviews.slice(0, 3).map((r, i) => (
          <li key={i} className="recenzija">
            <p className="ocena">★ {r.rating}/5</p>
            <p>{r.comment}</p>
            <p className="autor">{r.reviewerName}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}