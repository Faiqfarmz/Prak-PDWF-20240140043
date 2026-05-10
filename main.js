// =================== DATA ===================

const layananData = [
  { icon: "⚙️", title: "Servis Rutin", desc: "Servis berkala ringan & besar untuk menjaga performa motor tetap optimal setiap saat." },
  { icon: "🛢️", title: "Ganti Oli", desc: "Penggantian oli mesin dan transmisi dengan oli berkualitas sesuai spesifikasi motor." },
  { icon: "🔋", title: "Aki & Kelistrikan", desc: "Pengecekan dan perbaikan sistem kelistrikan, aki, lampu, dan komponen elektronik lainnya." },
  { icon: "🛞", title: "Ban & Velg", desc: "Ganti ban, tambal tubeless, balancing, dan pelurusan velg untuk keselamatan berkendara." },
  { icon: "🔩", title: "Tune-Up Mesin", desc: "Penyetelan karburator/injeksi, busi, dan filter udara agar mesin bertenaga dan irit BBM." },
  { icon: "🛑", title: "Rem & Kampas", desc: "Penggantian kampas rem, penyetelan, dan pengecekan sistem pengereman front & rear." },
];

const keunggulanData = [
  { icon: "🏆", title: "Mekanik Bersertifikat", desc: "Teknisi kami terlatih dan berpengalaman untuk semua jenis motor matik, bebek, dan sport." },
  { icon: "✅", title: "Sparepart Original", desc: "Hanya gunakan sparepart asli bergaransi. Tidak ada part palsu di bengkel kami." },
  { icon: "💬", title: "Konsultasi Gratis", desc: "Tanya kondisi motor dulu, diagnosa awal tanpa biaya. Estimasi harga jelas sebelum mulai." },
  { icon: "⏱️", title: "Pengerjaan Cepat", desc: "Servis ringan selesai dalam 1–2 jam. Kamu bisa tunggu atau kami antar motor ke lokasi." },
];

const hargaData = [
  {
    nama: "Paket Ringan", harga: "85.000", tag: "Populer",
    items: ["Ganti oli mesin", "Cek rem depan & belakang", "Cek tekanan ban", "Cek rantai & gear", "Gratis konsultasi"],
    highlight: false,
  },
  {
    nama: "Paket Standar", harga: "185.000", tag: "Terlaris",
    items: ["Semua di Paket Ringan", "Bersihkan karburator / injektor", "Setel klep", "Cek aki & kelistrikan", "Cek sistem pendingin", "Garansi servis 30 hari"],
    highlight: true,
  },
  {
    nama: "Paket Total Care", harga: "350.000", tag: "Lengkap",
    items: ["Semua di Paket Standar", "Tune-up lengkap", "Bersihkan busi & filter", "Cek & lumas bearing roda", "Laporan kondisi motor", "Garansi servis 60 hari"],
    highlight: false,
  },
];

const testimoniData = [
  { nama: "Rizal A.", motor: "Yamaha NMAX", bintang: 5, teks: "Servis cepat dan hasilnya memuaskan! Motor saya yang sebelumnya boros bensin jadi normal lagi setelah tune-up di sini. Harga sesuai estimasi, ga ada biaya tambahan tersembunyi." },
  { nama: "Dewi S.", motor: "Honda Vario 160", bintang: 5, teks: "Mekaniknya ramah dan jujur. Sudah pernah ke bengkel lain tapi disarankan ganti ini-itu. Di sini diperiksa dulu, ternyata cuma perlu penyesuaian kecil saja. Hemat!" },
  { nama: "Fitra M.", motor: "Kawasaki KLX 150", bintang: 5, teks: "Bawa motor offroad saya yang habis diajak touring. Langsung bersih, diservice total, dan dikembalikan dalam kondisi prima. Recommended banget untuk motor sport!" },
];

const faqData = [
  { q: "Apakah bisa booking tanpa datang langsung?", a: "Ya! Kamu bisa booking lewat website ini atau WhatsApp. Tim kami akan konfirmasi jadwal dan estimasi waktu pengerjaan." },
  { q: "Berapa lama waktu pengerjaan servis?", a: "Servis ringan biasanya 1–2 jam. Servis besar atau perbaikan kerusakan bisa 3–5 jam tergantung kondisi motor. Kami selalu infokan estimasi di awal." },
  { q: "Apakah ada garansi setelah servis?", a: "Tentu! Paket Standar mendapat garansi 30 hari, Paket Total Care garansi 60 hari. Jika ada keluhan setelah servis, kamu bisa kembali tanpa biaya tambahan." },
  { q: "Sparepart apa saja yang tersedia?", a: "Kami stok sparepart untuk berbagai merek: Honda, Yamaha, Suzuki, Kawasaki, TVS. Semua part adalah original atau OEM berkualitas." },
  { q: "Apakah ada layanan antar-jemput motor?", a: "Ada! Untuk wilayah Sleman dan sekitarnya, tersedia layanan jemput motor dengan biaya tambahan mulai Rp 15.000 tergantung jarak." },
];

const progressData = [
  { label: "Bay 1 – Honda Beat", status: "Selesai", pct: 100, color: "bg-green-500" },
  { label: "Bay 2 – Yamaha Aerox", status: "Dalam Proses", pct: 65, color: "bg-orange-500" },
  { label: "Bay 3 – Suzuki GSX", status: "Menunggu", pct: 15, color: "bg-yellow-500" },
];

// =================== RENDER ===================

function renderLayanan() {
  const grid = document.getElementById('layanan-grid');
  grid.innerHTML = layananData.map(l => `
    <div class="card group cursor-default">
      <div class="text-4xl mb-4">${l.icon}</div>
      <h3 class="text-xl font-semibold mb-2 group-hover:text-[#E85C13] transition-colors">${l.title}</h3>
      <p class="text-[#888] text-sm leading-relaxed">${l.desc}</p>
    </div>
  `).join('');
}

function renderKeunggulan() {
  const list = document.getElementById('keunggulan-list');
  list.innerHTML = keunggulanData.map(k => `
    <div class="flex gap-4 items-start">
      <div class="icon-box">${k.icon}</div>
      <div>
        <div class="font-semibold mb-1">${k.title}</div>
        <p class="text-[#888] text-sm leading-relaxed">${k.desc}</p>
      </div>
    </div>
  `).join('');
}

function renderProgress() {
  const area = document.getElementById('progress-area');
  area.innerHTML = progressData.map(p => `
    <div>
      <div class="flex justify-between text-sm mb-1">
        <span class="text-[#ccc]">${p.label}</span>
        <span class="text-xs text-[#888]">${p.status}</span>
      </div>
      <div class="w-full bg-[#2a2a2a] rounded-full h-2">
        <div class="${p.color} h-2 rounded-full transition-all duration-1000" style="width:${p.pct}%"></div>
      </div>
    </div>
  `).join('');
}

function renderHarga() {
  const grid = document.getElementById('harga-grid');
  grid.innerHTML = hargaData.map(h => `
    <div class="card relative ${h.highlight ? 'border-[#E85C13] border-2' : ''}">
      ${h.highlight
        ? `<div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#E85C13] text-white text-xs font-bold px-4 py-1 rounded-full">✦ ${h.tag}</div>`
        : `<div class="section-tag mb-3" style="font-size:11px">${h.tag}</div>`
      }
      <div class="bebas text-2xl mb-1 mt-2">${h.nama}</div>
      <div class="flex items-end gap-1 mb-5">
        <span class="text-[#888] text-sm">Rp</span>
        <span class="bebas text-5xl text-[#E85C13]">${h.harga}</span>
      </div>
      <ul class="space-y-2 mb-6">
        ${h.items.map(i => `<li class="flex gap-2 text-sm text-[#ccc]"><span class="text-[#E85C13] mt-0.5">✓</span>${i}</li>`).join('')}
      </ul>
      <button class="btn-${h.highlight ? 'primary' : 'outline'} w-full text-center" onclick="openModal()">Pilih Paket</button>
    </div>
  `).join('');
}

function renderTestimoni() {
  const grid = document.getElementById('testimoni-grid');
  grid.innerHTML = testimoniData.map(t => `
    <div class="card">
      <div class="stars mb-3">${'★'.repeat(t.bintang)}</div>
      <p class="text-[#ccc] text-sm leading-relaxed mb-5">"${t.teks}"</p>
      <div class="divider pt-4 flex items-center gap-3">
        <div class="w-9 h-9 rounded-full bg-[#E85C13] flex items-center justify-center text-white font-bold text-sm">${t.nama[0]}</div>
        <div>
          <div class="font-semibold text-sm">${t.nama}</div>
          <div class="text-[#888] text-xs">${t.motor}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderFaq() {
  const list = document.getElementById('faq-list');
  list.innerHTML = faqData.map((f, i) => `
    <div class="faq-item">
      <button class="w-full text-left py-5 flex justify-between items-center gap-4" onclick="toggleFaq(${i})">
        <span class="font-medium text-[#e8e8e8]">${f.q}</span>
        <span class="faq-icon text-[#E85C13] text-xl font-bold flex-shrink-0" id="faq-icon-${i}">+</span>
      </button>
      <div class="faq-answer pb-5 text-[#888] text-sm leading-relaxed" id="faq-ans-${i}">${f.a}</div>
    </div>
  `).join('');
}

// =================== FAQ TOGGLE ===================

function toggleFaq(i) {
  const ans = document.getElementById('faq-ans-' + i);
  const icon = document.getElementById('faq-icon-' + i);
  const isOpen = ans.classList.contains('open');
  document.querySelectorAll('.faq-answer').forEach(el => el.classList.remove('open'));
  document.querySelectorAll('.faq-icon').forEach(el => {
    el.classList.remove('rotate');
    el.textContent = '+';
  });
  if (!isOpen) {
    ans.classList.add('open');
    icon.classList.add('rotate');
    icon.textContent = '+';
  }
}

// =================== COUNTER ANIMATION ===================

function animateCounter(id, target, suffix = '') {
  let start = 0;
  const duration = 1500;
  const step = Math.ceil(target / (duration / 16));
  const el = document.getElementById(id);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = start.toLocaleString() + suffix;
  }, 16);
}

const heroObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    animateCounter('stat-pelanggan', 5200, '+');
    animateCounter('stat-tahun', 12);
    animateCounter('stat-mekanik', 8);
    animateCounter('stat-garansi', 60);
    heroObserver.disconnect();
  }
}, { threshold: 0.3 });

// =================== MODAL ===================

function openModal() {
  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('f-tanggal').min = today;
  document.getElementById('f-tanggal').value = today;
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
}

function submitBooking() {
  const nama = document.getElementById('f-nama').value.trim();
  const hp = document.getElementById('f-hp').value.trim();
  const motor = document.getElementById('f-motor').value.trim();
  const layanan = document.getElementById('f-layanan').value;
  if (!nama || !hp || !motor || !layanan) {
    alert('Mohon lengkapi semua field yang wajib diisi.');
    return;
  }
  closeModal();
  const toast = document.getElementById('toast');
  toast.style.display = 'block';
  setTimeout(() => toast.style.display = 'none', 4000);
  document.getElementById('f-nama').value = '';
  document.getElementById('f-hp').value = '';
  document.getElementById('f-motor').value = '';
  document.getElementById('f-layanan').value = '';
  document.getElementById('f-catatan').value = '';
}

// =================== MOBILE MENU ===================

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('open');
}

// =================== INIT ===================

renderLayanan();
renderKeunggulan();
renderProgress();
renderHarga();
renderTestimoni();
renderFaq();

heroObserver.observe(document.getElementById('stat-pelanggan'));
