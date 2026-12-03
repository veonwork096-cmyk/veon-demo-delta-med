// Facts only from veon/client.json (ids in comments). Nothing here is invented.
import yaremyk from "../assets/doctors/yaremyk.jpg";
import vovchanskyi from "../assets/doctors/vovchanskyi.jpg";
import lyshak from "../assets/doctors/lyshak.jpg";
import dzis from "../assets/doctors/dzis.jpg";
import kurnat from "../assets/doctors/kurnat.jpg";
import virt from "../assets/doctors/virt.jpg";
import lesniak from "../assets/doctors/lesniak.jpg";
import bahlai from "../assets/doctors/bahlai.jpg";
import type { ImageMetadata } from "astro";

export const FUTURE = "Розділ у розробці";

const mapUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export interface Branch {
  id: string;
  label: string;
  name: string;
  street: string;
  phone: string;
  phoneHref: string;
  map: string;
  postal: string;
}

// company.geography, company.contacts.phones, C-NAME
export const branches: Branch[] = [
  {
    id: "karadzhycha",
    label: "Філія 1",
    name: "Медичний центр «Дельта Мед»",
    street: "Караджича, 29 Б",
    phone: "+38 (073) 740-3-740",
    phoneHref: "tel:+380737403740",
    map: mapUrl("Львів, вулиця Караджича, 29Б"),
    postal: "вул. Караджича, 29 Б",
  },
  {
    id: "lychakivska",
    label: "Філія 2",
    name: "Медичний центр «Дельта Мед 2»",
    street: "Личаківська, 129",
    phone: "+38 (097) 740-4-740",
    phoneHref: "tel:+380977404740",
    map: mapUrl("Львів, вулиця Личаківська, 129"),
    postal: "вул. Личаківська, 129",
  },
];

// C-HOURS
export const hours = [
  { days: "Пн–Пт", time: "08:00–20:00" },
  { days: "Сб", time: "08:00–18:00" },
  { days: "Нд", time: "вихідний" },
];

// company.contacts
export const contacts = {
  telegram: "https://t.me/+380977404740",
  viber: "viber://chat/?number=%2B380977404740",
  email: "info@delta-med.com.ua",
};

// socials (confirmed)
export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/deltamedcenter/" },
  { name: "Facebook", href: "https://www.facebook.com/MCDeltaMed/" },
  { name: "TikTok", href: "https://www.tiktok.com/@deltamed.center" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCPfkCOP2U4nUD8xeYm71lpA" },
];

export const nav = [
  { href: "#onkolohiia", label: "Онкологія" },
  { href: "#napriamky", label: "Напрямки" },
  { href: "#check-up", label: "Check-up" },
  { href: "#opika", label: "Опіка на дім" },
  { href: "#likari", label: "Лікарі" },
  { href: "#zapys", label: "Контакти" },
];

// company.business_lines[1], products_services[0..3], S-F008
export const oncology = [
  { title: "Денний стаціонар хіміотерапії", text: "Хіміотерапія у Львові в умовах денного стаціонару." },
  { title: "Онкохірургія", text: "Хірургічне лікування у лікарів-онкохірургів центру." },
  { title: "Друга думка ізраїльських фахівців", text: "Ваш діагноз і план лікування переглядають фахівці з Ізраїлю." },
  { title: "Лікування в Ізраїлі", text: "Зокрема в клініці Іхілов (Сураські). Можливості для вашого випадку обговоріть з адміністратором." },
  { title: "Онлайн-консультація онколога", text: "Розмова з онкологом онлайн, без поїздки до центру." },
];

// company.business_lines[0] — 19 напрямків
export const directions = [
  "гастроентерологія", "гінекологія", "ендокринологія", "естетична гінекологія", "інфекційні захворювання",
  "кардіологія", "мамологія", "неврологія", "онкологія", "онкохірургія", "ортопедія-травматологія",
  "отоларингологія", "проктологія", "психотерапія", "судинна хірургія", "терапія", "урологія", "хірургія",
  "денний стаціонар хіміотерапії",
]
  .map((d) => d.charAt(0).toUpperCase() + d.slice(1))
  .sort((a, b) => a.localeCompare(b, "uk"));

// business_lines[3]
export const diagnostics = [
  "лабораторна діагностика", "УЗД", "ендоскопія (ЕГД, колоноскопія)", "електронейроміографія", "тимпанометрія", "біопсія",
];

// S-F015, business_lines[5]
export const careFor = [
  "пацієнтам після операцій і виписки",
  "онкологічним пацієнтам",
  "літнім людям із хронічними хворобами",
  "родинам, які доглядають близьких",
];
export const careParts = [
  "Лікарський супровід", "Медсестринський догляд", "Реабілітація", "Соціально-побутова підтримка", "Координація догляду",
];

export interface Doctor { name: string; role: string; img: ImageMetadata; }
// Names and specialties exactly as on /our-doctors/ (S-F001); oncologists first.
export const doctors: Doctor[] = [
  { name: "Яремик Наталя Степанівна", role: "Лікар онколог вищої категорії", img: yaremyk },
  { name: "Вовчанський Ярослав Дмитрович", role: "Лікар – хірург, онкохірург, мамолог", img: vovchanskyi },
  { name: "Лишак Христина Володимирівна", role: "Лікар-проктолог, лікар-хірург проктолог, лікар онкохірург", img: lyshak },
  { name: "Дзісь Іван Євгенович", role: "Лікар гематолог, кандидат медичних наук, перша кваліфікаційна категорія", img: dzis },
  { name: "Курнат Уляна Романівна", role: "Лікар гастроентеролог першої категорії, лікар дієтолог", img: kurnat },
  { name: "Вірт Ірина Ярославівна", role: "Лікар-кардіолог, терапевт", img: virt },
  { name: "Лесняк Олег Мар’янович", role: "Лікар уролог вищої категорії", img: lesniak },
  { name: "Баглай Руслана Михайлівна", role: "Лікар невролог вищої категорії", img: bahlai },
];

// company.products_services[8]
export const discount =
  "Знижка 10% на консультативно-діагностичні послуги — для пацієнтів із соціальними пільгами: ЗСУ, учасники бойових дій і члени їхніх родин, особи з інвалідністю I–III груп, пенсіонери. Знижка не діє на аналізи, маніпуляції та операції.";

export const faq = [
  { q: "Який графік роботи центру?", a: "Понеділок–п’ятниця з 08:00 до 20:00, субота з 08:00 до 18:00, неділя — вихідний." },
  { q: "Де знаходяться філії?", a: "У Львові дві філії: вул. Караджича, 29 Б (тел. +38 (073) 740-3-740) і вул. Личаківська, 129 (тел. +38 (097) 740-4-740)." },
  { q: "Чи є знижки для пацієнтів із пільгами?", a: discount },
  { q: "Куди виїжджає служба опіки на дім?", a: "Опіка на дім працює у межах Львова. Адресу й деталі догляду обговоріть з адміністратором телефоном або у Viber." },
  { q: "Як часто проходити check-up?", a: "Після 35 років — раз на рік, у віці 18–35 років — раз на два роки. Програми є окремо для жінок і чоловіків, до 40 і після 40 років." },
  { q: "Чи можна поговорити з онкологом онлайн?", a: "Так, у центрі є онлайн-консультація онколога. Щоб домовитися про час, напишіть у Telegram або Viber чи зателефонуйте у філію." },
];
