export interface PlaylistTrack {
  id: string;
  title: string;
  artist?: string;
  src: string;
}

const VIDEOS_BASE = "/videos";

export const playlistTracks: PlaylistTrack[] = [
  { id: "1", title: "Sarı Laleler", src: `${VIDEOS_BASE}/sari_laleler.mp4` },
  { id: "2", title: "Müzik Kutusu", src: `${VIDEOS_BASE}/muzik_kutusu.mp4` },
  { id: "3", title: "Dünyanın En Güzel Kızı", src: `${VIDEOS_BASE}/dünyanin_en_güzel_kizi.mp4` },
  { id: "4", title: "Ağlama Ben Ağlarım", src: `${VIDEOS_BASE}/aglama_ben_aglarim.mp4` },
  { id: "5", title: "Aç Bağrını", src: `${VIDEOS_BASE}/ac_bagrini.mp4` },
  { id: "6", title: "Benim Küçük Sevgilim", src: `${VIDEOS_BASE}/benim_kücük_sevgilim.mp4` },
  { id: "7", title: "M", src: `${VIDEOS_BASE}/m.mp4` },
  { id: "8", title: "Usul Usul", src: `${VIDEOS_BASE}/usul_usul.mp4` },
];
