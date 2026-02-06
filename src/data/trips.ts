export type TripLocation = {
  lat: number;
  lng: number;
  source?: string;
};

export type LocalPhotos = {
  cover: string;
  gallery: string[];
};

export type Trip = {
  id: string;
  slug: string;
  dateStart: string;
  dateEnd?: string;
  resortName: string;
  members: string[];
  transport: string;
  memories: string[];
  location: TripLocation;
  localPhotos: LocalPhotos;
  stockQuery: string;
};

type LocationPreset = TripLocation;

const resortLocations: Record<string, LocationPreset> = {
  "白馬コルチナ国際スキー場": {
    lat: 36.77778,
    lng: 137.88611,
    source:
      "https://ja.wikipedia.org/wiki/%E7%99%BD%E9%A6%AC%E3%82%B3%E3%83%AB%E3%83%81%E3%83%8A%E5%9B%BD%E9%9A%9B%E3%82%B9%E3%82%AD%E3%83%BC%E5%A0%B4"
  },
  "石打丸山スキー場": {
    lat: 36.97611,
    lng: 138.79472,
    source:
      "https://ja.wikipedia.org/wiki/%E7%9F%B3%E6%89%93%E4%B8%B8%E5%B1%B1%E3%82%B9%E3%82%AD%E3%83%BC%E5%A0%B4"
  },
  "舞子スノーリゾート": {
    lat: 36.98222,
    lng: 138.82444,
    source:
      "https://ja.wikipedia.org/wiki/%E8%88%9E%E5%AD%90%E3%82%B9%E3%83%8E%E3%83%BC%E3%83%AA%E3%82%BE%E3%83%BC%E3%83%88"
  },
  "川場スキー場": {
    lat: 36.768756,
    lng: 139.109843,
    source: "https://www.navitime.co.jp/poi?spot=02303-ski2900577"
  },
  "上越国際スキー場": {
    lat: 37.031824,
    lng: 138.818437,
    source: "https://www.navitime.co.jp/poi?spot=02303-ski3700148"
  },
  "GALA湯沢スキー場": {
    lat: 36.95072,
    lng: 138.799437,
    source: "https://www.navitime.co.jp/poi?spot=02303-ski3700158"
  },
  "みなかみほうだいぎスキー場": {
    lat: 36.837178,
    lng: 139.078513,
    source:
      "https://www.mapion.co.jp/m2/36.83717801%2C139.07851285%2C16/poi%3DILSP0000123436_ipclm"
  },
  "菅平高原スノーリゾート": {
    lat: 36.535743,
    lng: 138.334402,
    source:
      "https://www.mapion.co.jp/m2/36.53574327%2C138.33440171%2C16/poi%3DILSP0000123557_ipclm"
  },
  "竜王スキーパーク": {
    lat: 36.787377,
    lng: 138.448212,
    source:
      "https://www.mapion.co.jp/m2/36.78737687%2C138.44821184%2C16/poi%3DILSP0000123608_ipclm"
  },
  "戸狩温泉スキー場": {
    lat: 36.932326,
    lng: 138.38773,
    source:
      "https://www.mapion.co.jp/m2/36.93232638%2C138.38772988%2C16/poi%3DILSP0000123539_ipclm"
  },
  "ハンターマウンテン塩原": {
    lat: 36.937172,
    lng: 139.752275,
    source: "https://www.navitime.co.jp/poi?spot=02303-ski2900128"
  },
  "パルコール嬬恋スキーリゾート": {
    lat: 36.557132,
    lng: 138.463384,
    source:
      "https://www.mapion.co.jp/m2/36.55713171%2C138.46338439%2C16/poi%3DILSP0000123421_ipclm"
  },
  "Mt.乗鞍スノーリゾート": {
    lat: 36.117194,
    lng: 137.614018,
    source: "https://www.navitime.co.jp/poi?spot=02303-ski00062"
  }
};

const resortAliases: Record<string, string> = {
  白馬コルチナスキー場: "白馬コルチナ国際スキー場",
  嬬恋リゾート: "パルコール嬬恋スキーリゾート",
  乗鞍スノーリゾート: "Mt.乗鞍スノーリゾート"
};

function canonicalResortName(resortName: string) {
  return resortAliases[resortName] ?? resortName;
}

function locationOf(resortName: string): TripLocation {
  const canonical = canonicalResortName(resortName);
  const matched = resortLocations[canonical];
  if (!matched) {
    throw new Error(`座標が未定義のスキー場です: ${resortName}`);
  }
  return matched;
}

function localPhotosOf(slug: string): LocalPhotos {
  return {
    cover: `/photos/${slug}/cover.jpg`,
    gallery: ["01.jpg", "02.jpg", "03.jpg"].map((name) => `/photos/${slug}/${name}`)
  };
}

const rawTrips: Trip[] = [
  {
    id: "trip-2020-hakuba-cortina",
    slug: "2020-hakuba-cortina",
    dateStart: "2020-02-13",
    dateEnd: "2020-02-15",
    resortName: "白馬コルチナスキー場",
    members: ["たかと", "まさや", "れいや", "りつ", "あきと"],
    transport: "高速バス",
    memories: [],
    location: locationOf("白馬コルチナスキー場"),
    localPhotos: localPhotosOf("2020-hakuba-cortina"),
    stockQuery: "hakuba ski resort japan winter"
  },
  {
    id: "trip-2021-ishiuchi-maruyama",
    slug: "2021-ishiuchi-maruyama",
    dateStart: "2021-03-02",
    dateEnd: "2021-03-03",
    resortName: "石打丸山スキー場",
    members: ["りょうま", "あきと", "れいや", "たかと", "まさや"],
    transport: "新幹線",
    memories: ["のりたとこうたに電話", "３日目即帰宅"],
    location: locationOf("石打丸山スキー場"),
    localPhotos: localPhotosOf("2021-ishiuchi-maruyama"),
    stockQuery: "japan snowboard friends mountain"
  },
  {
    id: "trip-2022-maiko-spring",
    slug: "2022-maiko-spring",
    dateStart: "2022-03-20",
    dateEnd: "2022-03-21",
    resortName: "舞子スノーリゾート",
    members: ["れいや", "あきと", "こうた", "のりた", "りょうま", "たかと"],
    transport: "車（ノア）",
    memories: ["免許取り立て初スノボー", "れや部屋でマック"],
    location: locationOf("舞子スノーリゾート"),
    localPhotos: localPhotosOf("2022-maiko-spring"),
    stockQuery: "maiko snow resort japan snowboard"
  },
  {
    id: "trip-2023-kawaba",
    slug: "2023-kawaba",
    dateStart: "2023-02-18",
    resortName: "川場スキー場",
    members: ["たかと", "れいや", "まさや"],
    transport: "車（ヴォクシー）",
    memories: ["下道降りたら朝渋滞", "ポテト盛り放題"],
    location: locationOf("川場スキー場"),
    localPhotos: localPhotosOf("2023-kawaba"),
    stockQuery: "kawaba ski park powder snow"
  },
  {
    id: "trip-2023-joetsu-kokusai-full",
    slug: "2023-joetsu-kokusai-full",
    dateStart: "2023-02-23",
    dateEnd: "2023-02-24",
    resortName: "上越国際スキー場",
    members: ["まさや", "たかと", "りょうま", "こうた", "のりた", "あきと", "れいや"],
    transport: "車2台",
    memories: ["唯一のフルメンツ", "車メンツでグループ名"],
    location: locationOf("上越国際スキー場"),
    localPhotos: localPhotosOf("2023-joetsu-kokusai-full"),
    stockQuery: "joetsu ski resort japan group"
  },
  {
    id: "trip-2023-maiko-duo",
    slug: "2023-maiko-duo",
    dateStart: "2023-03-21",
    dateEnd: "2023-03-22",
    resortName: "舞子スノーリゾート",
    members: ["ほのか", "れいや"],
    transport: "車（ヴォクシー）",
    memories: ["宿が深夜うるさい", "レンタルウェアが臭い"],
    location: locationOf("舞子スノーリゾート"),
    localPhotos: localPhotosOf("2023-maiko-duo"),
    stockQuery: "winter trip ski lodge japan"
  },
  {
    id: "trip-2024-gala-yuzawa",
    slug: "2024-gala-yuzawa",
    dateStart: "2024-02-05",
    resortName: "GALA湯沢スキー場",
    members: ["れいや", "たかと"],
    transport: "新幹線",
    memories: ["イオンのチケット", "特に思い出無し"],
    location: locationOf("GALA湯沢スキー場"),
    localPhotos: localPhotosOf("2024-gala-yuzawa"),
    stockQuery: "gala yuzawa snowboarding japan"
  },
  {
    id: "trip-2024-joetsu-kokusai-duo",
    slug: "2024-joetsu-kokusai-duo",
    dateStart: "2024-02-11",
    resortName: "上越国際スキー場",
    members: ["ほのか", "れいや"],
    transport: "車（ヴォクシー）",
    memories: [],
    location: locationOf("上越国際スキー場"),
    localPhotos: localPhotosOf("2024-joetsu-kokusai-duo"),
    stockQuery: "japan ski day trip friends"
  },
  {
    id: "trip-2024-hodaigi",
    slug: "2024-hodaigi",
    dateStart: "2024-02-22",
    dateEnd: "2024-02-23",
    resortName: "みなかみほうだいぎスキー場",
    members: ["ほのか", "れいや"],
    transport: "車（ヴォクシー）",
    memories: ["マイウェア購入", "膝あざ", "ホテル坐山", "渋川伊香保観光"],
    location: locationOf("みなかみほうだいぎスキー場"),
    localPhotos: localPhotosOf("2024-hodaigi"),
    stockQuery: "minakami ski resort japan travel"
  },
  {
    id: "trip-2024-sugadaira",
    slug: "2024-sugadaira",
    dateStart: "2024-03-02",
    dateEnd: "2024-03-03",
    resortName: "菅平高原スノーリゾート",
    members: ["まさや", "たかと", "りょうま", "のりた", "れいや"],
    transport: "車（ヴォクシー）",
    memories: [],
    location: locationOf("菅平高原スノーリゾート"),
    localPhotos: localPhotosOf("2024-sugadaira"),
    stockQuery: "sugadaira snowboard japan"
  },
  {
    id: "trip-2024-ryuo",
    slug: "2024-ryuo",
    dateStart: "2024-03-09",
    resortName: "竜王スキーパーク",
    members: ["りょうま", "たかと", "まさや", "れいや"],
    transport: "車（ヴォクシー）",
    memories: [],
    location: locationOf("竜王スキーパーク"),
    localPhotos: localPhotosOf("2024-ryuo"),
    stockQuery: "ryuo ski park japan"
  },
  {
    id: "trip-2025-maiko-feb",
    slug: "2025-maiko-feb",
    dateStart: "2025-02-23",
    resortName: "舞子スノーリゾート",
    members: ["ほのか", "れいや", "りょうま", "のりた"],
    transport: "車（ヴォクシー）",
    memories: [],
    location: locationOf("舞子スノーリゾート"),
    localPhotos: localPhotosOf("2025-maiko-feb"),
    stockQuery: "snowboard road trip japan friends"
  },
  {
    id: "trip-2025-togari-onsen",
    slug: "2025-togari-onsen",
    dateStart: "2025-03-03",
    dateEnd: "2025-03-04",
    resortName: "戸狩温泉スキー場",
    members: ["れいや", "こうた", "のりた", "たかと", "りょうま"],
    transport: "車（ヴォクシー）",
    memories: ["ボード4枚を車に乗せた", "みんなでチェーン装着"],
    location: locationOf("戸狩温泉スキー場"),
    localPhotos: localPhotosOf("2025-togari-onsen"),
    stockQuery: "togari onsen ski resort japan"
  },
  {
    id: "trip-2025-maiko-mar",
    slug: "2025-maiko-mar",
    dateStart: "2025-03-20",
    resortName: "舞子スノーリゾート",
    members: ["ほのか", "れいや", "りょうま", "のりた"],
    transport: "車（ヴォクシー）",
    memories: [],
    location: locationOf("舞子スノーリゾート"),
    localPhotos: localPhotosOf("2025-maiko-mar"),
    stockQuery: "late season snowboarding japan"
  },
  {
    id: "trip-2025-hunter-mountain-shiobara",
    slug: "2025-hunter-mountain-shiobara",
    dateStart: "2025-12-28",
    resortName: "ハンターマウンテン塩原",
    members: ["れいや", "こうた", "たかと", "のりた"],
    transport: "車（ヴォクシー）",
    memories: [],
    location: locationOf("ハンターマウンテン塩原"),
    localPhotos: localPhotosOf("2025-hunter-mountain-shiobara"),
    stockQuery: "hunter mountain shiobara winter"
  },
  {
    id: "trip-2025-tsumagoi",
    slug: "2025-tsumagoi",
    dateStart: "2025-01-17",
    resortName: "嬬恋リゾート",
    members: ["れいや", "ほのか"],
    transport: "車（ヴォクシー）",
    memories: [],
    location: locationOf("嬬恋リゾート"),
    localPhotos: localPhotosOf("2025-tsumagoi"),
    stockQuery: "palcall tsumagoi ski resort"
  },
  {
    id: "trip-2026-norikura",
    slug: "2026-norikura",
    dateStart: "2026-01-31",
    dateEnd: "2026-02-01",
    resortName: "乗鞍スノーリゾート",
    members: ["れいや", "こうた", "のりた", "たかと", "りょうま"],
    transport: "車（ヴォクシー）",
    memories: ["晴れてたが吹雪いていた", "二日目は松本市街観光"],
    location: locationOf("乗鞍スノーリゾート"),
    localPhotos: localPhotosOf("2026-norikura"),
    stockQuery: "norikura snow resort japan"
  }
];

function validateSlugDuplication(targetTrips: Trip[]) {
  const seen = new Set<string>();
  for (const trip of targetTrips) {
    if (!/^[a-z0-9-]+$/.test(trip.slug)) {
      throw new Error(`slug が英数字ハイフン規約を満たしていません: ${trip.slug}`);
    }
    if (seen.has(trip.slug)) {
      throw new Error(`slug が重複しています: ${trip.slug}`);
    }
    seen.add(trip.slug);
  }
}

validateSlugDuplication(rawTrips);

export const trips = [...rawTrips].sort((a, b) => {
  const left = new Date(a.dateStart).getTime();
  const right = new Date(b.dateStart).getTime();
  return right - left;
});

export function getTripBySlug(slug: string) {
  return trips.find((trip) => trip.slug === slug);
}
