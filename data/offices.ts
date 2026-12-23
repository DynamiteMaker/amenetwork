export type OfficeLocale = "vi" | "en" | "ja" | "zh";

export type LocalizedText = Record<OfficeLocale, string>;

export type Office = {
  id: string;
  city: LocalizedText;
  label: "HEAD OFFICE" | "BRANCH";
  /** Street address; omitted for a location that is reached through its fanpage only. */
  address?: LocalizedText;
  country: "Viet Nam" | "Japan" | "Korea" | "Germany" | "France" | "Canada" | "United States";
  isHeadOffice?: boolean;
  /** Google Maps search query for `address`. */
  mapsQuery?: string;
  /** Facebook username of the official fanpage. */
  facebook?: string;
};

export const offices: Office[] = [
  {
    id: "hanoi",
    city: { vi: "HÀ NỘI", en: "HANOI", ja: "ハノイ", zh: "河内" },
    label: "HEAD OFFICE",
    address: {
      vi: "Tầng 2, Gemek Tower 1, An Khánh, Hà Nội",
      en: "2nd Floor, Gemek Tower 1, An Khanh, Hanoi",
      ja: "Gemek Tower 1 2階, アンカイン, ハノイ",
      zh: "Gemek Tower 1 2层, An Khanh, 河内",
    },
    country: "Viet Nam",
    isHeadOffice: true,
    mapsQuery: "Gemek+Tower+1+An+Khanh+Hanoi",
    facebook: "ame.hanoi.vn",
  },
  {
    id: "danang",
    city: { vi: "ĐÀ NẴNG", en: "DANANG", ja: "ダナン", zh: "岘港" },
    label: "BRANCH",
    address: {
      vi: "132 đường Xuân Thủy, Cẩm Lệ, Đà Nẵng",
      en: "132 Xuan Thuy Street, Cam Le, Da Nang",
      ja: "132 Xuan Thuy通り, カムレー区, ダナン",
      zh: "132 Xuan Thuy街, Cẩm Lệ, 岘港",
    },
    country: "Viet Nam",
    mapsQuery: "132+Xuan+Thuy+Cam+Le+Da+Nang",
  },
  {
    id: "hcm",
    city: { vi: "TP. HCM", en: "HO CHI MINH CITY", ja: "ホーチミン", zh: "胡志明市" },
    label: "BRANCH",
    address: {
      vi: "67 phường Bàn Cờ, Quận 3, TP. Hồ Chí Minh",
      en: "67 Ban Co Ward, District 3, Ho Chi Minh City",
      ja: "67 Ban Co Ward, District 3, ホーチミン",
      zh: "67 Ban Co坊, 第3郡, 胡志明市",
    },
    country: "Viet Nam",
    mapsQuery: "67+Ban+Co+Ward+District+3+Ho+Chi+Minh+City",
    facebook: "ametphochiminh",
  },
  {
    id: "tokyo",
    city: { vi: "TOKYO", en: "TOKYO", ja: "東京", zh: "东京" },
    label: "BRANCH",
    address: {
      vi: "2-10-3 Minami-Ikebukuro, Toshima-ku, Tokyo",
      en: "2-10-3 Minami-Ikebukuro, Toshima-ku, Tokyo",
      ja: "東京都豊島区南池袋2-10-3",
      zh: "东京都丰岛区南池袋2-10-3",
    },
    country: "Japan",
    mapsQuery: "2-10-3+Minami-Ikebukuro+Toshima-ku+Tokyo",
    facebook: "amemarketingjapan",
  },
  {
    id: "haiphong",
    city: { vi: "HẢI PHÒNG", en: "HAI PHONG", ja: "ハイフォン", zh: "海防" },
    label: "BRANCH",
    country: "Viet Nam",
    facebook: "amehaiphong",
  },
  {
    id: "quangbinh",
    city: { vi: "QUẢNG BÌNH", en: "QUANG BINH", ja: "クアンビン", zh: "广平" },
    label: "BRANCH",
    country: "Viet Nam",
    facebook: "amequangbinh",
  },
  {
    id: "daklak",
    city: { vi: "ĐẮK LẮK", en: "DAK LAK", ja: "ダクラック", zh: "得乐" },
    label: "BRANCH",
    country: "Viet Nam",
    facebook: "amedaklak",
  },
  {
    id: "cantho",
    city: { vi: "CẦN THƠ", en: "CAN THO", ja: "カントー", zh: "芹苴" },
    label: "BRANCH",
    country: "Viet Nam",
    facebook: "amecantho",
  },
  {
    id: "korea",
    city: { vi: "HÀN QUỐC", en: "KOREA", ja: "韓国", zh: "韩国" },
    label: "BRANCH",
    country: "Korea",
    facebook: "amemarketingkorea",
  },
  {
    id: "germany",
    city: { vi: "ĐỨC", en: "GERMANY", ja: "ドイツ", zh: "德国" },
    label: "BRANCH",
    country: "Germany",
    facebook: "ame.germany.global",
  },
  {
    id: "france",
    city: { vi: "PHÁP", en: "FRANCE", ja: "フランス", zh: "法国" },
    label: "BRANCH",
    country: "France",
    facebook: "amemarketingfrance",
  },
  {
    id: "canada",
    city: { vi: "CANADA", en: "CANADA", ja: "カナダ", zh: "加拿大" },
    label: "BRANCH",
    country: "Canada",
    facebook: "amemarketingcanada",
  },
  {
    id: "us",
    city: { vi: "HOA KỲ", en: "UNITED STATES", ja: "アメリカ", zh: "美国" },
    label: "BRANCH",
    country: "United States",
    facebook: "ame.us.global",
  },
];

export const CONTACT = {
  brand: "AME MARKETING",
  email: "amemartech@gmail.com",
  phoneDisplay: "+84 941 076 762",
  phoneTel: "+84941076762",
  whatsappUrl: "https://wa.me/84941076762",
  whatsappLabel: "CHAT VIA WHATSAPP",
};
