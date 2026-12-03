import Link from "next/link";

export default function NijePronadjeno() {
  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-2xl font-bold">Stranica nije pronađena</h1>
      <p className="mt-2">Proizvod koji tražiš ne postoji.</p>
      <Link href="/" className="mt-4 inline-block text-blue-600 hover:underline">
        Nazad na listu
      </Link>
    </main>
  );
}