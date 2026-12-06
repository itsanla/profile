import daftar from "./aset.json";

// Ilustrasi disimpan di R2 (bucket blog, awalan site/), bukan di repo.
// Nama objek berisi hash isi, jadi aman di-cache lama; daftar diperbarui oleh scripts/unggah-aset.py.
const BASE = "https://assets.anla.harpanda.com/";

export function aset(nama: string): string | null {
  const kunci = (daftar as Record<string, string>)[nama];
  return kunci ? BASE + kunci : null;
}
