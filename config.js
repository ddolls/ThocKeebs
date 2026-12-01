/**
 * ThocKeebs - Website Configuration
 * Kamu bisa mengubah nomor WhatsApp, harga jasa, status batch, alamat workshop, dan data antrean di sini!
 */

const THOC_CONFIG = {
  // Informasi Toko
  shopName: "ThocKeebs",
  tagline: "Upgrade Keyboard Anda, Rasakan Perbedaannya.",
  description: "Layanan Jasa Lube Switch & Tuning Stabilizer Mechanical Keyboard Profesional. Menghadirkan feel super smooth dan suara Thock maksimal.",
  
  // Kontak WhatsApp Admin (Format angka tanpa '+' atau spasi, contoh: '6285722333327')
  whatsappNumber: "6285722333327", 
  adminName: "Admin ThocKeebs",
  
  // Lokasi & Alamat Pengiriman Workshop (Tampil di bagian Alamat Kirim & Tombol Salin Label)
  shippingAddress: {
    receiverName: "ThocKeebs Studio (Admin Lube)",
    phone: "0857-2233-3327",
    city: "Kota Bandung, Jawa Barat",
    fullAddress: "Komplek Panghegar, Jl. Padepokan Raya No. 09 B RT.06/09, Kel. Cipadung Kulon, Kec. Panyileukan, Kota Bandung, Jawa Barat 40614",
    benchmarkNotes: "Masuk Gang, samping pesantren Rumah Prestasi / As-Salam (Pagar Hitam Hijau dalam Gang)",
    mapsUrl: "https://www.google.com/maps/place/ThocKeebs+Studio/@-6.9193357,107.7032353,17z/data=!4m6!3m5!1s0x2e68dd8a7688754d:0x8f6b33c22ec83eef!8m2!3d-6.9193357!4d107.7032353!16s%2Fg%2F11_06v5q7y",
    mapsShareUrl: "https://share.google/VoRRhhcmHah7c1TW8"
  },
  
  expeditionSupported: ["JNE", "J&T", "SiCepat", "GoSend (Sameday/Instant)", "GrabExpress", "Paxel"],
  
  // Prefix Nomor Order Unik Pelanggan
  orderPrefix: "TK-",
  
  // Status Pre-Order Studio
  batchInfo: {
    statusBadge: "PRE-ORDER TERBUKA",
    slotsRemaining: 6,
    totalSlots: 10,
    etaStandard: "0.5 - 1 Hari (< 100 pcs)",
    etaBulk: "1 - 2 Hari (> 100 pcs)"
  },

  // Daftar Harga Jasa (dalam Rupiah)
  pricing: {
    // Switch Lubing
    switchLubeStandard: 2000,      // Rp 2.000 / pcs (Sesuai Katalog resmi)
    switchLubeFilm: 2800,          // Rp 2.800 / pcs (Lube + Switch Film)
    switchLubeFullMod: 3500,       // Rp 3.500 / pcs (Lube + Film + Spring Swap)
    
    // Stabilizer Tuning
    stabsPlateMount: 35000,        // 1 Board Fullset Plate-Mount Stabs (Wire balancing + Lube)
    stabsPerWire: 8000,            // Per-wire stabilizer tuning
    
    // Add-on Mods
    holeeModAddon: 10000,          // Holee Mod Fullset (Porous tape / Teflon)
    bandaidPcbMod: 8000,           // Band-Aid Mod / Pad di PCB
    desolderPerSwitch: 1500        // Jasa Desolder per switch (khusus non-hotswap)
  },

  // Konfigurasi Merchandise Pre-Order
  merchandise: {
    tshirtName: "ThocKeebs Exploded Switch T-Shirt",
    defaultThumbnail: "Photo/Merchandise/Product/TShirt.jpg?v=2",
    sizeChartImage: "Photo/Merchandise/Size%20Chart.jpg",
    normalPrice: 120000,
    preorderPrice: 100000,
    sizeSurcharges: {
      XXL: 10000,
      XXXL: 10000
    },
    isPreorder: true,
    colors: [
      { key: "black", nameId: "Hitam", nameEn: "Black", hex: "#141416", image: "Photo/Merchandise/Product/Colors/Black.jpg?v=2" },
      { key: "blue",  nameId: "Biru",  nameEn: "Blue",  hex: "#0d1b8c", image: "Photo/Merchandise/Product/Colors/Blue.jpg?v=2" },
      { key: "red",   nameId: "Merah", nameEn: "Red",   hex: "#a80d0d", image: "Photo/Merchandise/Product/Colors/Red.jpg?v=2" },
      { key: "white", nameId: "Putih", nameEn: "White", hex: "#f4f4f5", image: "Photo/Merchandise/Product/Colors/White.jpg?v=2" }
    ]
  },

  // Database Antrean Pre-Order Demo (Pelanggan bisa cek status dengan ID ini atau No WA)
  sampleQueue: [
    {
      orderId: "THOC-1041",
      customerName: "Dimas Arya",
      phoneTail: "8123",
      switchModel: "Gateron Milky Yellow Pro (70 pcs)",
      packageName: "Lube Standar (Krytox 205g0) + Holee Mod Stabs",
      statusStep: 4, // 1: Booking Diterima, 2: Tiba di Lab, 3: Lubing Progress, 4: Sound Test & QC, 5: Selesai
      statusText: "Sound Test & QC Passed",
      notes: "Suara Thock sangat deep, video sound test telah dikirimkan via WA.",
      eta: "Siap kirim sore ini"
    },
    {
      orderId: "THOC-1042",
      customerName: "Rian Pratama",
      phoneTail: "7762",
      switchModel: "Vertex V1 (90 pcs)",
      packageName: "Lube + Deskeys Film + Plate-Mount Stabs",
      statusStep: 3,
      statusText: "Sedang Dikerjakan (Lubing & Filming)",
      notes: "Proses pengerjaan stem dan housing rails.",
      eta: "Selesai besok siang"
    },
    {
      orderId: "THOC-1043",
      customerName: "Kevin Wijaya",
      phoneTail: "4490",
      switchModel: "Akko Cream Yellow V3 (68 pcs)",
      packageName: "Lube Standar + Plate Stabs Mod",
      statusStep: 2,
      statusText: "Paket Tiba di Workshop",
      notes: "Switch telah diterima dan lolos verifikasi jumlah switch.",
      eta: "Masuk antrean pengerjaan malam ini"
    }
  ],

  // Google Apps Script API endpoint untuk data katalog works otomatis
  worksSheetApi: "https://script.google.com/macros/s/AKfycby-lUbeLyTLZQyMU4ZRaw0GNdfuHV4SYyg4-4ZBk8_zzmlvVmAIF44M1Ge9ea9LBGFe/exec",

  // Akun Sosial Media & Marketplace
  socials: {
    instagram: "https://instagram.com/thockeebs",
    instagramHandle: "@thockeebs",
    tiktok: "https://www.tiktok.com/@thockeebsofficial",
    tiktokHandle: "@thockeebsofficial",
    tokopedia: "https://tokopedia.com/thockeebs",
    shopee: "https://shopee.co.id/thockeebs"
  }
};

// Export jika dipakai dalam environment module
if (typeof module !== "undefined" && module.exports) {
  module.exports = THOC_CONFIG;
}
