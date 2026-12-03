const API_URL = "https://dummyjson.com";

export type Recenzija = {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
};

export type Proizvod = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  category: string;
  thumbnail: string;
  images: string[];
  reviews: Recenzija[];
};

export type Kategorija = {
  slug: string;
  name: string;
  url: string;
};

type OdgovorListe = {
  products: Proizvod[];
  total: number;
  skip: number;
  limit: number;
};

async function dohvati<T>(putanja: string): Promise<T> {
  const res = await fetch(`${API_URL}${putanja}`);
  if (!res.ok) {
    throw new Error(`API greška: ${res.status}`);
  }
  return res.json();
}

export async function dohvatiProizvode(): Promise<Proizvod[]> {
  const podaci = await dohvati<OdgovorListe>("/products?limit=12");
  return podaci.products;
}

export async function dohvatiProizvod(id: number): Promise<Proizvod | null> {
  const res = await fetch(`${API_URL}/products/${id}`);
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`API greška: ${res.status}`);
  }
  return res.json();
}

export async function pretraziProizvode(q: string): Promise<Proizvod[]> {
  const podaci = await dohvati<OdgovorListe>(
    `/products/search?q=${encodeURIComponent(q)}`
  );
  return podaci.products;
}

export async function dohvatiKategorije(): Promise<Kategorija[]> {
  return dohvati<Kategorija[]>("/products/categories");
}

export async function dohvatiProizvodeKategorije(
  slug: string
): Promise<Proizvod[]> {
  const podaci = await dohvati<OdgovorListe>(
    `/products/category/${encodeURIComponent(slug)}`
  );
  return podaci.products;
}

export function cenaSaPopustom(price: number, popust: number): number {
  return Math.round(price * (1 - popust / 100) * 100) / 100;
}

export function sortiraj(proizvodi: Proizvod[], sort?: string): Proizvod[] {
  const kopija = [...proizvodi];
  if (sort === "price-asc") kopija.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") kopija.sort((a, b) => b.price - a.price);
  if (sort === "rating-desc") kopija.sort((a, b) => b.rating - a.rating);
  return kopija;
}