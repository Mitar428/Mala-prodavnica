import Image from "next/image";
import Link from "next/link";
import { cenaSaPopustom, type Proizvod } from "@/lib/api";

export default function ProizvodKartica({ proizvod }: { proizvod: Proizvod }) {
  const imaPopust = proizvod.discountPercentage >= 1;
  const novaCena = cenaSaPopustom(proizvod.price, proizvod.discountPercentage);

  return (
    <Link href={`/proizvodi/${proizvod.id}`} className="kartica">
      <div className="kartica-slika">
        {imaPopust && (
          <span className="znacka">-{Math.round(proizvod.discountPercentage)}%</span>
        )}
        <Image
          src={proizvod.thumbnail}
          alt={proizvod.title}
          width={300}
          height={300}
          className="slika-kartice"
        />
      </div>
      <div className="kartica-telo">
        <p className="kategorija">{proizvod.category}</p>
        <h2 className="kartica-naslov">{proizvod.title}</h2>
        <div className="kartica-dno">
          <div className="cene">
            <span className="cena">${novaCena.toFixed(2)}</span>
            {imaPopust && <span className="stara">${proizvod.price.toFixed(2)}</span>}
          </div>
          <span className="ocena">★ {proizvod.rating}</span>
        </div>
      </div>
    </Link>
  );
}