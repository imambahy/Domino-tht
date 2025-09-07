export type Domino = {
  a: number; //angka pertama (atas)
  b: number; //angka kedua (bawah)
  id: string; //id unik untuk react key (wajib untuk list rendering)
}

// sample data
export const SAMPLE_DOMINOS: Domino[] = [
  { a: 6, b: 1, id: "6-1" },
  { a: 4, b: 3, id: "4-3" },
  { a: 5, b: 1, id: "5-1" },
  { a: 3, b: 4, id: "3-4" },
  { a: 1, b: 1, id: "1-1" },
  { a: 3, b: 4, id: "3-4-dup" }, // duplicate of [3,4]
  { a: 1, b: 2, id: "1-2" },
]

// helper function, buat handle duplicate detection
export const normalizeKey = (domino: Domino) => {
  const min = Math.min(domino.a, domino.b); //ambil angka terkecil
  const max = Math.max(domino.a, domino.b); //ambil angka terbesar
  return `${min}-${max}`; //hasil: "1-3" untuk [1,3] atau [3,1]
}