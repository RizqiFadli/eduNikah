"use client";

import StepCard from "@/components/tata-cara/StepCard";
import { tataCara } from "@/data/tataCara";
import {
  ClipboardList, ScrollText, Users,
  Gem, BookMarked, HandHeart
} from "lucide-react";

const stepIkon = {
  syarat: <ClipboardList size={13} />,
  niat: <ScrollText size={13} />,
  "wali-saksi": <Users size={13} />,
  mahar: <Gem size={13} />,
  akad: <BookMarked size={13} />,
  doa: <HandHeart size={13} />,
};

export default function TataCara() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header Halaman */}
      <div className="bg-white border-b border-gray-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
            Panduan Lengkap
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-4 mb-3">
            Tata Cara Pernikahan dalam Islam
          </h1>
          <p className="text-gray-500 text-base max-w-2xl leading-relaxed">
            Panduan lengkap prosesi pernikahan Islam mulai dari syarat,
            niat, akad nikah, hingga doa setelah akad.
          </p>

          {/* Navigasi Anchor — ikon lucide */}
          <div className="flex flex-wrap gap-2 mt-6">
            {tataCara.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              >
                {stepIkon[item.id]}
                {item.judul}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Konten Step */}
      <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
        {tataCara.map((item, index) => (
          <StepCard key={item.id} data={item} index={index} />
        ))}

        {/* Penutup */}
        <div className="bg-green-700 rounded-2xl p-8 text-center text-white">
          <div className="text-4xl mb-4">🤲</div>
          <h3 className="text-xl font-bold mb-3">
            Semoga Menjadi Keluarga Sakinah, Mawaddah, Warahmah
          </h3>
          <p className="text-green-100 text-sm max-w-xl mx-auto leading-relaxed">
            Pernikahan adalah ibadah seumur hidup. Pastikan dilandaskan
            dengan kesiapan fisik, mental, dan finansial yang matang
            agar membawa kebahagiaan dunia dan akhirat.
          </p>
        </div>
      </div>

    </div>
  );
}