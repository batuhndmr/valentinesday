export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
}

export const timelineItems: TimelineItem[] = [
  { id: "1", date: "[TARİH]", title: "İlk tanışma", description: "Her şeyin başladığı an." },
  { id: "2", date: "[TARİH]", title: "İlk tarih", description: "Unutulmaz bir gün." },
  { id: "3", date: "[TARİH]", title: "İlk 14 Şubat", description: "Birlikte ilk kutlayacağımız." },
];
