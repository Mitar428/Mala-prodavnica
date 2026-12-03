import ProizvodKartica from "@/components/proizvodiKartica";
import { dohvatiProizvode } from "@/lib/api";

export default async function Home() {
  const proizvodi = await dohvatiProizvode();

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Mala prodavnica</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {proizvodi.map((proizvod) => (
          <ProizvodKartica key={proizvod.id} proizvod={proizvod} />
        ))}
      </div>
    </main>
  );
}