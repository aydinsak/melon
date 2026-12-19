const DEFAULT_AREA_LABEL = "Pamanukan, Kabupaten Subang, Jawa Barat";
const DEFAULT_MAP_QUERY = "Pamanukan, Subang, Jawa Barat";

export const GREENHOUSE_LOCATION = {
  areaLabel: DEFAULT_AREA_LABEL,
  note: "Titik peta sementara menampilkan area Pamanukan, Subang. Hubungi kami lewat WhatsApp sebelum berkunjung agar kami bisa membagikan titik lokasi tepat dan ketersediaan panen.",
  embedUrl:
    process.env.NEXT_PUBLIC_MAPS_EMBED_URL?.trim() ||
    `https://www.google.com/maps?q=${encodeURIComponent(DEFAULT_MAP_QUERY)}&z=13&output=embed`,
  mapsUrl:
    process.env.NEXT_PUBLIC_MAPS_LINK_URL?.trim() ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DEFAULT_MAP_QUERY)}`,
} as const;
