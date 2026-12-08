export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  size: string;
  material: string;
  model_url?: string | null;
}

export const products: Product[] = [
  {
    id: "golden-retriever",
    name: "Golden Retriever Figurine",
    price: 39,
    image:
      "https://images.unsplash.com/photo-1767112724517-d68e27451358?auto=format&fit=crop&w=800&q=80",
    description:
      "Warm, friendly Golden Retriever sculpt capturing floppy ears and a happy sit.",
    size: "10cm",
    material: "PLA",
  },
  {
    id: "persian-cat",
    name: "Persian Cat Figurine",
    price: 39,
    image:
      "https://images.unsplash.com/photo-1588621332104-5e128b074d51?auto=format&fit=crop&w=800&q=80",
    description:
      "Fluffy Persian cat figurine with fine layered coat texture and expressive face.",
    size: "10cm",
    material: "PLA",
  },
  {
    id: "french-bulldog",
    name: "French Bulldog Figurine",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1753475585317-3a8328a0cdd3?auto=format&fit=crop&w=800&q=80",
    description:
      "Compact Frenchie with signature bat ears and sturdy desktop stance.",
    size: "10cm",
    material: "PLA",
  },
  {
    id: "corgi",
    name: "Corgi Figurine",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1597633544424-4da83804df40?auto=format&fit=crop&w=800&q=80",
    description:
      "Cheerful Pembroke Welsh Corgi figurine with perked ears and stubby paws.",
    size: "10cm",
    material: "PLA",
  },
  {
    id: "maine-coon",
    name: "Maine Coon Cat Figurine",
    price: 42,
    image:
      "https://images.unsplash.com/photo-1624477737871-2e6583e7deb0?auto=format&fit=crop&w=800&q=80",
    description:
      "Majestic Maine Coon sculpt featuring tufted ears and a full plumed tail.",
    size: "10cm",
    material: "PLA",
  },
  {
    id: "husky",
    name: "Husky Figurine",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1563889362352-b0492c224f62?auto=format&fit=crop&w=800&q=80",
    description:
      "Alert Siberian Husky figurine with sharp silhouette and poised posture.",
    size: "10cm",
    material: "PLA",
  },
  {
    id: "rabbit",
    name: "Rabbit Figurine",
    price: 29,
    image:
      "https://images.unsplash.com/photo-1643595099757-98c8cb441f85?auto=format&fit=crop&w=800&q=80",
    description:
      "Cute bunny figurine with tall ears and a smooth, minimalist matte finish.",
    size: "10cm",
    material: "PLA",
  },
  {
    id: "panda",
    name: "Panda Figurine",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1628889923625-e3b33f73d780?auto=format&fit=crop&w=800&q=80",
    description:
      "Playful sitting panda figurine crafted for desks, shelves, and gifts.",
    size: "10cm",
    material: "PLA",
  },
  {
    id: "shiba-inu",
    name: "Shiba Inu Figurine",
    price: 42,
    image:
      "https://images.unsplash.com/photo-1747650464546-dac6ed38d6b3?auto=format&fit=crop&w=800&q=80",
    description:
      "Charming Shiba Inu sculpt with curled tail and signature fox-like smile.",
    size: "10cm",
    material: "PLA",
  },
  {
    id: "kitten",
    name: "Kitten Figurine",
    price: 29,
    image:
      "https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?auto=format&fit=crop&w=800&q=80",
    description:
      "Tiny curious kitten figurine with playful paws, ideal as a keepsake.",
    size: "10cm",
    material: "PLA",
  },
];
