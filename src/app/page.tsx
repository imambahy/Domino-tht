"use client";
import React, { useMemo, useRef, useState } from "react";
import DominoCard from "../components/DominoCard";
import { Domino, SAMPLE_DOMINOS, normalizeKey } from "../lib/dominoData";

export default function Page() {
  // save original sample buat reset
  const originalRef = useRef<Domino[]>(SAMPLE_DOMINOS); //useRef biar ga re render when there's a change
  const [dominos, setDominos] = useState<Domino[]>(originalRef.current); //dominos tuh state yang menyimpan array saat ini
  const [inputTotal, setInputTotal] = useState<string>(""); //string soalnya input dari html

  // jumlah double (a === b)
  const doubleCount = useMemo(
    () => dominos.filter((d) => d.a === d.b).length,
    [dominos]
  );

  // formatted source text, ex: [[6,1], [4,3], ...] ngubah array jadi string
  const sourceText = useMemo(
    //useMemo buat ngitung ulang jika dominos berubah
    () => "[" + dominos.map((d) => `[${d.a},${d.b}]`).join(",") + "]",
    [dominos] //karna intinya nanti buat render text
  );

  function sortAsc() {
    setDominos((prev) => {
      const copy = [...prev]; //buat copy array nya
      copy.sort((x, y) => {
        const tx = x.a + x.b,
          ty = y.a + y.b; //total masing-masing card
        if (tx !== ty) return tx - ty; //total (kecil ke besar)

        const xmin = Math.min(x.a, x.b),
          ymin = Math.min(y.a, y.b);
        if (xmin !== ymin) return xmin - ymin; //angka terkecil

        return Math.max(x.a, x.b) - Math.max(y.a, y.b); //angka terbesar
      });
      return copy;
    });
  }

  function sortDesc() {
    setDominos((prev) => {
      const copy = [...prev];
      copy.sort((x, y) => {
        const tx = x.a + x.b,
          ty = y.a + y.b;
        if (tx !== ty) return ty - tx; //total (besar ke kecil)

        const xmin = Math.min(x.a, x.b),
          ymin = Math.min(y.a, y.b);
        if (xmin !== ymin) return ymin - xmin; //angka terkecil (besar ke kecil)

        return Math.max(y.a, y.b) - Math.max(x.a, x.b); //angka terbesar (besar ke kecil)
      });
      return copy;
    });
  }

  function removeDuplicatesAllInstances() {
    const counts: Record<string, number> = {};
    dominos.forEach(
      (d) => (counts[normalizeKey(d)] = (counts[normalizeKey(d)] || 0) + 1)
    ); //buat count masing-masing card ke dalam counts
    setDominos((prev) => prev.filter((d) => counts[normalizeKey(d)] === 1)); //filter buat nge remove yang lebih dari 1
  }

  function flipAll() {
    setDominos((prev) =>
      prev.map((d, i) => ({
        ...d, //directive spread buat copy semua property dari d
        a: d.b, //flip a dan b dari card tersebut jadi [1,3] menjadi [3,1]
        b: d.a, //flip a dan b dari card tersebut jadi [1,3] menjadi [3,1]
        id: `${d.a}-${d.b}-${i}`, //buat id unik untuk react key
      }))
    );
  }

  function removeByTotal() {
    const val = Number(inputTotal);
    if (Number.isNaN(val)) return; //validasi input
    setDominos((prev) => prev.filter((d) => d.a + d.b !== val)); //filter buat nge remove yang totalnya sama dengan input
    setInputTotal(""); //reset input
  }

  function resetAll() {
    setDominos(originalRef.current); //reset ke original
    setInputTotal(""); //reset input
  }

  return (
    <main className="min-h-screen bg-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Dominoes</h1>

        {/* Source */}
        <div className="mb-3 rounded border border-gray-200 bg-gray-50 p-3">
          <div className="text-sm font-semibold mb-2">Source</div>
          <div className="text-xs font-mono text-gray-700 break-words">
            {sourceText}
          </div>
        </div>

        {/* Double numbers */}
        <div className="mb-6 rounded border border-gray-200 bg-gray-50 p-3">
          <div className="text-sm font-semibold mb-2">Double Numbers</div>
          <div className="text-base text-gray-800">{doubleCount}</div>
        </div>

        {/* Domino cards */}
        <div className="flex flex-wrap gap-3 mb-5">
          {dominos.map((d) => (
            <DominoCard key={d.id} domino={d} />
          ))}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-2 mb-3">
          <button
            onClick={sortAsc}
            className="px-3 py-2 bg-blue-600 text-white rounded"
          >
            Sort (ASC)
          </button>
          <button
            onClick={sortDesc}
            className="px-3 py-2 bg-blue-600 text-white rounded"
          >
            Sort (DESC)
          </button>
          <button
            onClick={flipAll}
            className="px-3 py-2 bg-blue-600 text-white rounded"
          >
            Flip
          </button>
          <button
            onClick={removeDuplicatesAllInstances}
            className="px-3 py-2 bg-red-600 text-white rounded"
          >
            Remove Dup
          </button>
          <button
            onClick={resetAll}
            className="px-3 py-2 bg-gray-700 text-white rounded"
          >
            Reset
          </button>
        </div>

        {/* Remove by total */}
        <div className="mb-6">
          <input
            type="number"
            value={inputTotal}
            onChange={(e) => setInputTotal(e.target.value)}
            placeholder="Input Number"
            className="w-full mb-2 px-3 py-2 border rounded"
          />
          <button
            onClick={removeByTotal}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Remove
          </button>
        </div>
      </div>
    </main>
  );
}
