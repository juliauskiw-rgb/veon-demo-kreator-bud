// Facts come only from veon/client.json (C-001…C-025, contacts), checked 25.12.2026.
import type { ImageMetadata } from "astro";
import creator from "../assets/client/19656_CC_prewiev.jpg";
import krauss from "../assets/client/19660_KG_prewiev_2.jpg";
import gravity from "../assets/client/25616_DSC_8926.jpg";
import dnipro from "../assets/client/17386_DA_prewiev_2-(1).jpg";
import warsaw from "../assets/client/19663_Warsh_prewiev.jpg";
import beethoven from "../assets/client/9133_preview.jpg";
import edem from "../assets/client/23598_2026-02-25-12.17.56.jpg";
import omriyane from "../assets/client/25683_KB_main_preview.jpg";

export const CHECKED = "25.12.2026";

export interface Phone { text: string; tel: string; dept: string }
export interface Estate {
  id: string;
  name: string;
  address: string;
  state: string;
  price?: string;
  planned?: boolean;
  note?: string;
  call: string;
  phone: Phone;
  image?: { src: ImageMetadata; alt: string; caption: string };
}
export interface City { id: string; label: string; heading: string; open: string; estates: Estate[] }

const p = (text: string, dept: string): Phone => ({ text, dept, tel: text.startsWith("+") ? text.replace(/[^+\d]/g, "") : "+38" + text.replace(/\D/g, "") });

export const phones = {
  central: p("067 375-29-84", "Центральний відділ продажу"),
  creator: p("044 290-11-98", "Відділ продажу Creator City"),
  krauss: p("044 290-11-99", "Відділ продажу Krauss Gallery"),
  gravity: p("044 294-88-08", "Відділ продажу Gravity Park"),
  dnipro: p("067 395-81-34", "Відділ продажу Dnipro Island"),
  ternopil: p("067 576-57-72", "Відділ продажу «Тернопіль»"),
  warsaw: p("067 620-21-53", "Відділ продажу «Варшавський»"),
  beverly: p("067 620-10-19", "Відділ продажу Beverly Hills"),
  stryiska: p("067 448-97-09", "Відділ продажу на вул. Стрийській"),
  beethoven: p("067 247-16-26", "Відділ продажу «Бетховен»"),
  katowice: p("+48 22 230 2106", "Відділ продажу в Катовицях"),
  kyivDesk: p("044 363-02-50", "Приймальня, Київ"),
  ternopilDesk: p("067 620-11-97", "Приймальня, Тернопіль"),
};

const render = "візуалізація";

// Inside each city floors go from the highest price to the lowest; objects without a price stay at the bottom.
export const cities: City[] = [
  {
    id: "kyiv", label: "Київ", heading: "Житлові комплекси у Києві", open: "gravity-park",
    estates: [
      { id: "vernadsky", name: "Vernadsky", address: "Святошинський район", state: "У проєкті", planned: true, call: "Подзвонити щодо Vernadsky", phone: phones.central },
      { id: "krauss-gallery", name: "Krauss Gallery", address: "вул. Круглоуніверситетська, 5-7", state: "Будується", price: "254 648", call: "Подзвонити в Krauss Gallery", phone: phones.krauss, image: { src: krauss, alt: "Krauss Gallery: будинок зі скляним рогом на міській вулиці", caption: render } },
      { id: "creator-city", name: "Creator City", address: "вул. Дегтярівська, 17-19", state: "Черга 1 введена, будинки 2–4 будуються", price: "128 400,3", call: "Подзвонити в Creator City", phone: phones.creator, image: { src: creator, alt: "Creator City: висотний будинок із заокругленим фасадом", caption: render } },
      { id: "gravity-park", name: "Gravity Park", address: "просп. Берестейський, 139", state: "Частину будинків введено, 11 та 11.02–11.06 будуються", price: "72 760,17", call: "Подзвонити в Gravity Park", phone: phones.gravity, image: { src: gravity, alt: "Дитячий майданчик у дворі Gravity Park", caption: "фото" } },
      { id: "dnipro-island", name: "Dnipro Island", address: "вул. Дніпровська Набережна, 16А", state: "Будується, у продажу", price: "67 983,69", note: "−15% на 2-кімнатні квартири", call: "Подзвонити в Dnipro Island", phone: phones.dnipro, image: { src: dnipro, alt: "Dnipro Island: будинок зі ступінчастими терасами", caption: render } },
    ],
  },
  {
    id: "kyivska", label: "Київська обл.", heading: "Будинки в Київській області", open: "omriyane-city",
    estates: [
      { id: "omriyane-city", name: "OMRIYANE CITY", address: "с. Білогородка", state: "Черга 1 будується", price: "68 592,37", call: "Подзвонити щодо OMRIYANE CITY", phone: phones.central, image: { src: omriyane, alt: "OMRIYANE CITY: одноповерховий будинок із терасою та басейном", caption: render } },
    ],
  },
  {
    id: "lviv", label: "Львів", heading: "Житлові комплекси у Львові", open: "beethoven",
    estates: [
      { id: "beethoven", name: "Бетховен", address: "вул. Городницька, 47", state: "Будинки 6, 7 введені, 8, 9 будуються", price: "74 186,38", note: "до −10% на квартири", call: "Подзвонити в «Бетховен»", phone: phones.beethoven, image: { src: beethoven, alt: "ЖК «Бетховен» у Львові: чотири висотні будинки навколо двору", caption: "зображення забудовника" } },
      { id: "stryiska", name: "Стрийська, 115", address: "вул. Стрийська, 115", state: "Будинки 1–6 введені, 7 будується", call: "Подзвонити на Стрийську", phone: phones.stryiska },
    ],
  },
  {
    id: "ternopil", label: "Тернопіль", heading: "Житлові комплекси у Тернополі", open: "warsaw-deluxe",
    estates: [
      { id: "naberezhna", name: "Набережна Вежа", address: "вул. Білецька, 30", state: "Будується", price: "68 401,2", call: "Подзвонити щодо Набережної Вежі", phone: phones.ternopil },
      { id: "dominikanskyi", name: "Домініканський", address: "вул. Юліана Опільського", state: "Будується", price: "68 401,2", call: "Подзвонити щодо Домініканського", phone: phones.ternopil },
      { id: "warsaw-deluxe", name: "Варшавський deluxe", address: "Підволочиське шосе", state: "Будинки 9–13 введені, 14, 15 будуються", price: "49 629,03", call: "Подзвонити у «Варшавський»", phone: phones.warsaw, image: { src: warsaw, alt: "Варшавський deluxe: чотириповерховий будинок із широкими балконами", caption: render } },
      { id: "warsaw", name: "Варшавський мікрорайон", address: "Тернопіль", state: "Будинки 1–6 введені, 7, 8 будуються", price: "38 000", call: "Подзвонити у «Варшавський»", phone: phones.warsaw },
      { id: "beverly-deluxe", name: "Беверлі Хіллз DELUXE", address: "вул. Микулинецька, 116", state: "Черга 1 введена, черги 2–4 будуються", price: "32 148,56", note: "Є позначка «Оселя», умови уточнюйте", call: "Подзвонити в Beverly Hills", phone: phones.beverly },
      { id: "edem-town", name: "EDEM Таун", address: "вул. Тролейбусна, 14", state: "Черги 1 і 2 будуються", price: "32 148,56", call: "Подзвонити щодо EDEM Таун", phone: phones.ternopil, image: { src: edem, alt: "EDEM Таун: ряд будинків із двосхилими дахами", caption: render } },
    ],
  },
  {
    id: "katowice", label: "Катовиці", heading: "Житловий комплекс у Катовицях", open: "central-park",
    estates: [
      { id: "central-park", name: "Central Park", address: "вул. Міколовська, 100а", state: "Будується", call: "Подзвонити в Central Park", phone: phones.katowice },
    ],
  },
];

export interface StateRow { name: string; place: string; unit: string; done: string[]; building: string[]; phone: Phone }
export const states: StateRow[] = [
  { name: "Gravity Park", place: "Київ", unit: "Будинки", done: ["2", "4", "11.01", "11.07", "11.08", "11.09", "11.10"], building: ["11", "11.02", "11.03", "11.04", "11.05", "11.06"], phone: phones.gravity },
  { name: "Creator City", place: "Київ", unit: "Черга та будинки", done: ["1"], building: ["2", "3", "4"], phone: phones.creator },
  { name: "Бетховен", place: "Львів", unit: "Будинки", done: ["6", "7"], building: ["8", "9"], phone: phones.beethoven },
  { name: "Стрийська, 115", place: "Львів", unit: "Будинки", done: ["1", "2", "3", "4", "5", "6"], building: ["7"], phone: phones.stryiska },
  { name: "Варшавський deluxe", place: "Тернопіль", unit: "Будинки", done: ["9", "10", "11", "12", "13"], building: ["14", "15"], phone: phones.warsaw },
  { name: "Варшавський мікрорайон", place: "Тернопіль", unit: "Будинки", done: ["1", "2", "3", "4", "5", "6"], building: ["7", "8"], phone: phones.warsaw },
  { name: "Беверлі Хіллз DELUXE", place: "Тернопіль", unit: "Черги", done: ["1"], building: ["2", "3", "4"], phone: phones.beverly },
];

export const completed = ["Atlanta Tower", "Manhattan", "Панорама", "Парковий комплекс", "Метрополь", "Галицький", "Монреаль", "Над ставом", "Київська 5Б", "Садове Місто", "Липова 39А", "Дружби/Миру 11А", "Андріївський", "Green Line", "Карпенка 18А", "Говард", "Науки 58"];

export interface Office { city: string; addresses: { label?: string; text: string; query: string }[]; phones: Phone[]; emails: string[] }
export const offices: Office[] = [
  { city: "Київ", addresses: [{ label: "Головний офіс", text: "вул. Дегтярівська, 17, корпус 1", query: "Київ, вул. Дегтярівська, 17" }], phones: [phones.central, phones.gravity, phones.creator, phones.krauss, phones.dnipro, phones.kyivDesk], emails: ["office_kyiv@kreator-bud.com"] },
  { city: "Тернопіль", addresses: [{ text: "вул. Листопадова, 1/3", query: "Тернопіль, вул. Листопадова, 1/3" }, { label: "«Варшавський»", text: "Підволочиське шосе, 5", query: "Тернопіль, Підволочиське шосе, 5" }, { label: "Beverly Hills", text: "вул. Микулинецька, 116", query: "Тернопіль, вул. Микулинецька, 116" }], phones: [phones.ternopil, phones.warsaw, phones.beverly, phones.ternopilDesk], emails: ["apartment_ternopil@kreator-bud.com", "warshavsky.rayon@gmail.com", "BeverlyTernopil@gmail.com", "office@kreator-bud.com"] },
  { city: "Львів", addresses: [{ label: "«Бетховен»", text: "вул. Городницька, 47", query: "Львів, вул. Городницька, 47" }, { text: "вул. Стрийська, 115", query: "Львів, вул. Стрийська, 115" }], phones: [phones.beethoven, phones.stryiska], emails: ["apartment_lviv@kreator-bud.com"] },
  { city: "Катовиці", addresses: [{ text: "вул. Університетська, 13", query: "Katowice, Uniwersytecka 13" }], phones: [phones.katowice], emails: ["centralparkpoland@gmail.com"] },
];

export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/kreatorbud/" },
  { name: "Facebook", url: "https://www.facebook.com/kreatorbyd/" },
  { name: "YouTube", url: "https://www.youtube.com/c/%D0%9A%D1%80%D0%B5%D0%B0%D1%82%D0%BE%D1%80-%D0%91%D1%83%D0%B4" },
];

export const nav = [
  ["Обрати ЖК", "#vybir"], ["Акції", "#aktsii"], ["Будинки", "#budynky"], ["Що збудовано", "#stan"], ["Оплата", "#oplata"], ["Контакти", "#kontakty"],
] as const;

export const nb = (s: string) => s.replace(/ /g, "\u00a0");
