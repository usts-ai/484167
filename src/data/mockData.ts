export type TabId = "accueil" | "menu" | "fidelite" | "carte";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
  isNew?: boolean;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  distance: string;
  openUntil: string;
  rating: number;
}

export interface Reward {
  id: string;
  title: string;
  points: number;
  image: string;
}

export const BRAND = {
  name: "Sakura Rolls",
  tagline: "Sushi frais, fidelite gourmande",
};

export const USER = {
  firstName: "Marie",
  points: 1240,
  nextReward: 1500,
  tier: "Gold",
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "1",
    name: "Plateau Signature",
    description: "24 pieces assorties, saumon, thon et crevette",
    price: 28.9,
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&q=80",
    tag: "Best-seller",
  },
  {
    id: "2",
    name: "Dragon Roll",
    description: "Avocat, anguille glacee, sauce unagi",
    price: 14.5,
    image:
      "https://images.unsplash.com/photo-1611143669185-0e32ac0f7da6?w=600&q=80",
    isNew: true,
  },
  {
    id: "3",
    name: "California Classic",
    description: "Crabe, avocat, concombre, sesame",
    price: 9.9,
    image:
      "https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&q=80",
  },
  {
    id: "4",
    name: "Sashimi Premium",
    description: "12 tranches de poisson du jour",
    price: 22.0,
    image:
      "https://images.unsplash.com/photo-1563612114135-041a2b52bb0b?w=600&q=80",
    tag: "Chef",
  },
  {
    id: "5",
    name: "Poke Bowl Saumon",
    description: "Riz vinaigre, saumon, edamame, mangue",
    price: 16.5,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
    isNew: true,
  },
];

export const STORES: Store[] = [
  {
    id: "1",
    name: "Sakura Rolls Opera",
    address: "12 Boulevard des Capucines, Paris",
    distance: "350 m",
    openUntil: "23h00",
    rating: 4.8,
  },
  {
    id: "2",
    name: "Sakura Rolls Marais",
    address: "45 Rue des Francs-Bourgeois, Paris",
    distance: "1,2 km",
    openUntil: "22h30",
    rating: 4.6,
  },
  {
    id: "3",
    name: "Sakura Rolls Lyon Part-Dieu",
    address: "Centre commercial Part-Dieu, Lyon",
    distance: "2,8 km",
    openUntil: "23h30",
    rating: 4.9,
  },
];

export const REWARDS: Reward[] = [
  {
    id: "1",
    title: "Maki offert",
    points: 500,
    image:
      "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80",
  },
  {
    id: "2",
    title: "Menu duo -20%",
    points: 800,
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80",
  },
  {
    id: "3",
    title: "Plateau VIP gratuit",
    points: 1500,
    image:
      "https://images.unsplash.com/photo-1611143669185-0e32ac0f7da6?w=400&q=80",
  },
];

export const NOTIFICATIONS = [
  {
    id: "1",
    title: "Nouveaute : Dragon Roll epice",
    time: "Il y a 2 h",
  },
  {
    id: "2",
    title: "Double points ce week-end",
    time: "Hier",
  },
];

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80";
