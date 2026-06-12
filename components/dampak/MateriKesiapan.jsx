"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Brain,
  Wallet,
  CheckCircle2,
  Heart,
  Users,
  BookOpen,
  Shield,
  Star,
  Sunrise,
} from "lucide-react";
import { nasihatData, nasihatIslam } from "@/data/dampakData";

const ikonMap = {
  Activity: <Activity size={20} />,
  Brain: <Brain size={20} />,
  Wallet: <Wallet size={20} />,
  Heart: <Heart size={18} />,
  Users: <Users size={18} />,
  BookOpen: <BookOpen size={18} />,
  Shield: <Shield size={18} />,
  Star: <Star size={18} />,
  Sunrise: <Sunrise size={18} />,
};

export default function MateriKesiapan() {
  return (
    <div className="space-y-10">
      {/* Judul Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
          Panduan Sebelum Menikah
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mt-4 mb-3">
          Kesiapan yang Harus Dimiliki Sebelum Menikah
        </h2>
        <p className="text-gray-500 text-sm max-w-2xl mx-auto leading-relaxed">
          Berdasarkan{" "}
          <strong>10 Dimensi Kesiapan Berkeluarga versi BKKBN</strong>, ada tiga
          kesiapan utama yang wajib dimiliki sebelum memutuskan menikah.
        </p>
      </motion.div>

      {/* 3 Kartu Kesiapan */}
      {nasihatData.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className={`rounded-2xl border p-8 md:p-10 ${item.warna.bg} ${item.warna.border}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Kiri — Header & Deskripsi */}
            <div className="lg:col-span-1">
              <span
                className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full mb-4 ${item.warna.badge}`}
              >
                {ikonMap[item.icon]}
                {item.judul}
              </span>
              <h3 className="text-xl font-extrabold text-gray-800 mb-3">
                {item.judul}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {item.deskripsi}
              </p>
              <div className="bg-white rounded-xl px-4 py-3 border border-white shadow-sm">
                <p className="text-xs text-gray-400">
                  📚 Sumber: {item.sumber}
                </p>
              </div>
            </div>

            {/* Kanan — Poin-poin */}
            <div className="lg:col-span-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                Yang Perlu Dipersiapkan
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {item.poin.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="bg-white rounded-xl p-4 shadow-sm border border-white flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={16}
                      className={`mt-0.5 shrink-0 ${item.warna.icon}`}
                    />
                    <span className="text-gray-600 text-sm leading-relaxed">
                      {p}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Section Nasihat Islam */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-green-700 rounded-2xl p-8 md:p-10"
      >
        <div className="text-center mb-8">
          <span className="text-xs font-semibold bg-green-600 text-green-100 px-3 py-1 rounded-full">
            Perspektif Islam
          </span>
          <h3 className="text-2xl font-extrabold text-white mt-4 mb-2">
            Nasihat untuk Muda-Mudi yang Ingin Menikah
          </h3>
          <p className="text-green-200 text-sm max-w-xl mx-auto">
            Pernikahan yang berkah dimulai dari niat yang benar dan persiapan
            yang matang
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {nasihatIslam.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-green-600 rounded-xl p-5 hover:bg-green-500 transition-colors"
            >
              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center mb-3 text-white">
                {ikonMap[item.icon]}
              </div>
              <h4 className="font-bold text-white text-sm mb-2">
                {item.judul}
              </h4>
              <p className="text-green-100 text-xs leading-relaxed">
                {item.isi}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Penutup */}
        <div className="mt-8 bg-green-600 rounded-xl p-8 text-center">
          {/* Teks Arab — lebih besar */}
          <p
            className="text-white text-3xl md:text-4xl leading-loose font-medium mb-6"
            dir="rtl"
            lang="ar"
          >
            وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا
            لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً
            وَّرَحْمَةًۗ
          </p>

          <hr className="border-green-500 mb-5" />

          {/* Terjemahan */}
          <p className="text-white text-sm leading-relaxed max-w-2xl mx-auto mb-3">
            "Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan
            pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu
            merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan
            kasih sayang."
          </p>

          <p className="text-green-300 text-xs font-semibold tracking-wide">
            — QS. Ar-Rum: 21
          </p>
        </div>
      </motion.div>
    </div>
  );
}
