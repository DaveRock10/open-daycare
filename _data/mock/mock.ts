// Solo datos y tipos: sin JSX ni importaciones de componentes.

export type IconKey = "feed" | "children" | "notices" | "account";

export type NavItem = {
  label: string; // texto visible en español
  href: string; // siempre "#"
  icon: IconKey;
  active?: boolean; // true solo en el ícono "feed"
};

export type Author = {
  initials: string; // cadena vacía cuando el avatar es un ícono
  name: string;
  avatarClass: string; // clases Tailwind basadas en tokens de @theme
};

export type PostKind = "achievement" | "activity" | "announcement";

export type Post = {
  id: string;
  kind: PostKind;
  author: Author;
  time: string;
  postedBy: string;
  audience: string;
  body: string;
  likes: number;
  comments: number;
  photoCaption?: string;
};

export const currentUser = {
  initials: "C",
  name: "Caro Giménez",
  role: "Maestra · Soles",
  roomLabel: "GUARDERÍA · SALA SOLES",
  greeting: "Buenas, Caro",
  childrenAndDate: "12 niños · martes 17 jun",
};

const mateo: Author = {
  initials: "M",
  name: "Mateo",
  avatarClass: "bg-avatar-blue text-avatar-blue-ink",
};

const generalAnnouncement: Author = {
  initials: "",
  name: "Anuncio general",
  avatarClass: "bg-avatar-lilac text-avatar-lilac-ink",
};

export const navItems: NavItem[] = [
  { label: "Feed", href: "#", icon: "feed", active: true },
  { label: "Niños", href: "#", icon: "children" },
  { label: "Avisos", href: "#", icon: "notices" },
  { label: "Mi cuenta", href: "#", icon: "account" },
];

export const posts: Post[] = [
  {
    id: "post-achievement-mateo",
    kind: "achievement",
    author: mateo,
    time: "14:20",
    postedBy: "publicado por vos",
    audience: "familia de Mateo",
    body: "¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.",
    likes: 3,
    comments: 1,
  },
  {
    id: "post-activity-mateo",
    kind: "activity",
    author: mateo,
    time: "09:40",
    postedBy: "publicado por vos",
    audience: "familia de Mateo",
    body: "Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.",
    likes: 5,
    comments: 2,
    photoCaption: "Foto · pintando con témperas",
  },
  {
    id: "post-announcement-general",
    kind: "announcement",
    author: generalAnnouncement,
    time: "07:50",
    postedBy: "publicado por vos",
    audience: "toda la sala",
    body: "El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.",
    likes: 8,
    comments: 0,
  },
];
