/**
 * Galeri: public/photos içindeki dosya adları.
 * music.jpeg → sadece müzik kartında (PlaylistPlayer). Grid'de göstermiyoruz.
 * led_isik.webp → anı panosu arka planı.
 */

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  date: string;
  description?: string;
}

const PHOTOS_BASE = "/photos";

const photoFiles = [
  "1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg", "6.jpeg", "7.jpeg", "8.jpeg", "9.jpeg", "10.jpeg",
  "11.jpeg", "12.jpeg", "13.jpeg", "14.jpeg", "15.jpeg", "16.jpeg", "17.jpeg", "18.jpeg", "19.jpeg", "20.jpeg",
  "21.jpeg", "22.jpeg", "23.jpeg", "24.jpeg", "25.jpeg", "26.jpeg", "27.jpeg", "28.jpeg", "29.jpeg", "30.jpeg",
  "baby.jpeg",
  "romantic_date.jpeg",
];

const titles = [
  "İlk sarıldığımız fotoğrafımız",
  "Sana karşı ilk şebekliğim",
  "İlk kampımız",
  "İlk aşık olduğum fotoğrafınız",
  "İlk kıvılcım",
  "Heyecandan kalbimin yerinden çıktığı ilk anlardan birisi",
  "İlk alıverişimizde güldürenime gülerken",
  "İlk beraber alışverişimiz",
  "İlk beraber yaptığımız yemek ve maç sevdamız (Trabzon maçı unutmam)",
  "Kar tanemizle ilk fotoğrafım",
  "İlk şehirlerarası yolculuğumuz",
  "Sahilden",
  "İlk beraber lunaparkımız",
  "Akdeniz sahilinden",
  "Kahvaltı sonrası paparazilere yakalanırken",
  "İlk beraber gittiğimiz düğün ve dansımız",
  "Yalova / Bursa seyahatimizden (tarihi çınar)",
  "İlk beraber bindiğimiz dönme dolap (yükseklik hoş değildi)",
  "Beraber ilk karlı günümüz ve senin tatlılığın",
  "Meşhur ayna",
  "İlk beraber yılbaşımız",
  "Tatlığın vücut bulmuş hali",
  "Şebek çocuk",
  "Mutlu aile tablosu (bi dahakine elini değil kendini istiyoruz)",
  "Bir takım yemek denemeleri",
  "Baba - oğul * uyku",
  "Fenerli babanın fenerli oğlu",
  "Baba - oğul - annenin eli",
  "İlk beraber kokteylimiz",
  "Senden sonra değer vermeye başladığım gözlerim ve sürpriz yumurtan",
  "Benim hiçbir zaman büyümeyen küçük bebeğim",
  "3. ay yemeğimiz",
];

const dates = [
  "23 Ağustos 2025",
  "25 Ağustos 2025",
  "23 Ağustos 2025",
  "∞",
  "22 Ağustos 2025",
  "23 Ağustos 2025",
  "13 Eylül 2025",
  "13 Eylül 2025",
  "14 Eylül 2025",
  "14 Eylül 2025",
  "2 Ekim 2025",
  "11 Eylül 2025",
  "2 Ekim 2025",
  "2 Ekim 2025",
  "3 Ekim 2025",
  "4 Ekim 2025",
  "1 Kasım 2025",
  "2 Ekim 2025",
  "1 Ocak 2026",
  "4 Ocak 2026",
  "1 Ocak 2026",
  "∞",
  "∞",
  "10 Ocak 2026",
  "29 Kasım 2025",
  "25 Ocak 2026",
  "4 Şubat 2026",
  "25 Ocak 2026",
  "21 Ekim 2025",
  "4 Kasım 2025",
  "∞",
  "2 Aralık 2025",
];

export const galleryItems: GalleryItem[] = photoFiles.map((src, i) => ({
  id: `photo-${i + 1}`,
  src: `${PHOTOS_BASE}/${encodeURIComponent(src)}`,
  title: titles[i] ?? `Anı ${i + 1}`,
  date: dates[i] ?? "[TARİH]",
  description: undefined,
}));
