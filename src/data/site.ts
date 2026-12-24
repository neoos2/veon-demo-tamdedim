// All facts come from veon/client.json (ids in comments). Nothing here is invented.
export const contacts = {
  phoneHref: "tel:+380673503113", // company.contacts.phones
  phoneText: "067 350 31 13", // C-B011
  email: "info@tamdedim.ua",
  telegram: "https://telegram.me/TamDeDim_bot", // a bot, not a live manager
  hours: "пн-пт 9:00-18:00",
  hoursFull: "пн-пт 9:00-18:00, сб-нд вихідні",
};

export const offices = [
  { city: "Тернопіль", role: "головний офіс", street: "вул. Родини Барвінських, 3", query: "Тернопіль, вул. Родини Барвінських, 3" },
  { city: "Львів", role: "відділ продажу", street: "просп. Свободи, 12, оф. 4", query: "Львів, проспект Свободи, 12" },
];

export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/tamdedim/" },
  { name: "Facebook", url: "https://www.facebook.com/tamdedim/" },
  { name: "TikTok", url: "https://www.tiktok.com/@tamdedim" },
  { name: "YouTube", url: "https://www.youtube.com/@tamdedim" },
];

export const mapUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export type Project = {
  id: string;
  name: string;
  city: "Тернопіль" | "Львів";
  type: "Житло" | "Комерція";
  address: string;
  year: number;
  quarter: number;
  floors: string;
  status: string;
  price: string;
  img: string; // base name in public/img
  widths: number[];
  alt: string;
};

// Order inside a year: by quarter, then by name (concept.md).
export const projects: Project[] = [
  { id: "zhk-central", name: "ЖК Central", city: "Львів", type: "Житло", address: "Львів, вул. Данила Галицького, 2а (р-н Сокільники)", year: 2027, quarter: 2, floors: "5 поверхів, 40 квартир", status: "Будується", price: "від 1 100 $", img: "central", widths: [480, 720, 960], alt: "Візуалізація ЖК Central у Львові" },
  { id: "bc-parkovyj", name: "БЦ «Парковий»", city: "Тернопіль", type: "Комерція", address: "Тернопіль, вул. Бережанська, 42", year: 2027, quarter: 2, floors: "9 поверхів", status: "Останні пропозиції", price: "від 45 500 ₴", img: "parkovyj", widths: [480, 720, 960, 1280], alt: "Візуалізація бізнес-центру «Парковий» у Тернополі" },
  { id: "zhk-druzhnij-dim", name: "ЖК «Дружній Дім»", city: "Тернопіль", type: "Житло", address: "Тернопіль, вул. Яреми, 18", year: 2028, quarter: 4, floors: "10 поверхів", status: "Будується", price: "від 38 000 ₴", img: "druzhnij-dim", widths: [480, 720, 960, 1280], alt: "Візуалізація ЖК «Дружній Дім» у Тернополі" },
  { id: "zhk-garmoniya", name: "ЖК «Гармонія»", city: "Тернопіль", type: "Житло", address: "Тернопіль, вул. Бордуляка, 10", year: 2029, quarter: 2, floors: "10 поверхів", status: "Будується", price: "від 43 000 ₴", img: "garmoniya", widths: [480, 720, 960, 1280], alt: "Візуалізація ЖК «Гармонія» у Тернополі" },
  { id: "zhk-galyczkyj-dvir", name: "ЖК «Галицький Двір»", city: "Тернопіль", type: "Житло", address: "Тернопільська обл., с. Петриків", year: 2029, quarter: 3, floors: "5 поверхів", status: "Будується", price: "від 39 564 ₴", img: "galyczkyj-dvir", widths: [480, 720, 960, 1280], alt: "Візуалізація ЖК «Галицький Двір» у селі Петриків" },
  { id: "zhk-tarnavsky", name: "ЖК «Tarnavsky»", city: "Тернопіль", type: "Житло", address: "Тернопіль, вул. Тарнавського, 7", year: 2029, quarter: 4, floors: "11 поверхів", status: "Будується", price: "від 36 500 ₴", img: "tarnavsky-row", widths: [480, 720, 960, 1280], alt: "Візуалізація ЖК «Tarnavsky» у Тернополі, правий фасад і двір" },
  { id: "zhk-sportyvnyj", name: "ЖК «Спортивний»", city: "Тернопіль", type: "Житло", address: "Тернопіль, вул. Спортивна", year: 2029, quarter: 4, floors: "10 поверхів", status: "Будується", price: "від 33 000 ₴", img: "sportyvnyj", widths: [480, 720, 960, 1280], alt: "Візуалізація ЖК «Спортивний» у Тернополі" },
  { id: "zhk-prostir", name: "ЖК «Простір»", city: "Тернопіль", type: "Житло", address: "Тернопіль, вул. Текстильна", year: 2031, quarter: 1, floors: "10 поверхів", status: "Новий ЖК", price: "від 49 455 ₴", img: "prostir", widths: [480, 720, 960, 1280], alt: "Візуалізація ЖК «Простір» у Тернополі" },
];

export const years = [2027, 2028, 2029, 2031].map((year) => ({
  year,
  items: projects.filter((p) => p.year === year),
}));

export const plural = (n: number) => (n === 1 ? "адреса" : "адреси");

export const nav = [
  { label: "Проєкти", href: "#projects" },
  { label: "Розтермінування", href: "#payment" },
  { label: "Про компанію", href: "#about" },
  { label: "Акції та новини", future: true },
  { label: "Контакти", href: "#contacts" },
];
