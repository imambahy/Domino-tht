import React from "react";
import type { Domino } from "../lib/dominoData";

// interface untuk props yang diterima
type Props = { domino: Domino }; //menerima object domino dari parent

// component yang menerima props dan me-render DOM
export default function DominoCard({ domino }: Props) {
  return (
    <div className="w-14 h-28 border-2 border-gray-400 bg-white rounded flex flex-col items-center justify-between py-2">
      {/* ANGKA ATAS - Menampilkan angka pertama */}
      <div className="text-lg font-bold">{domino.a}</div>
      
      {/* GARIS PEMISAH - Garis horizontal di tengah */}
      <div className="w-8 h-0.5 bg-gray-400"></div>
      
      {/* ANGKA BAWAH - Menampilkan angka kedua */}
      <div className="text-lg font-bold">{domino.b}</div>
    </div>
  );
}
