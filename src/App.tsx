import { FormEvent, useState } from "react";
import bMusicStudio from "./assets/b-music-studio.jpeg";
import chiaroStudio from "./assets/chiaro-studio.jpeg";
import dreamMusicStudio from "./assets/dream-music-studio.jpeg";
import studioHero from "./assets/studio-hero.png";
import threeSMusicStudio from "./assets/3s-music-studio.jpeg";

type Page = "home" | "profile" | "booking" | "payment" | "history" | "account";
type IconName = "arrow" | "back" | "calendar" | "check" | "clock" | "home" | "location" | "music" | "search" | "star" | "ticket" | "upload" | "user";

type Studio = {
  id: number;
  name: string;
  shortName: string;
  address: string;
  price: number;
  extra: string;
  hours: string[];
  rating: string;
  reviews: number;
  distance: string;
  tone: string;
  image: string;
  imagePosition: string;
};

function Login({ onLogin }: { onLogin: (username: string) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submitLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Masukkan username dan password terlebih dahulu.");
      return;
    }
    onLogin(username.trim());
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7f7fa] text-[#181725]">
      <div className="absolute inset-y-0 right-0 hidden w-[52%] lg:block">
        <img src={studioHero} alt="Suasana studio musik Studioin" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17162a]/45 to-[#17162a]/10" />
        <div className="absolute inset-x-12 bottom-12 rounded-[28px] border border-white/20 bg-[#17162a]/75 p-7 text-white shadow-2xl backdrop-blur-xl">
          <p className="text-[11px] font-extrabold uppercase tracking-[.15em] text-[#a9a4ff]">Studio musik di Gading Serpong</p>
          <h2 className="mt-3 max-w-xl text-[32px] font-extrabold leading-tight tracking-[-.04em]">Temukan ruang latihan, pilih jadwal, lalu langsung main.</h2>
          <div className="mt-6 flex gap-6 text-xs font-bold text-white/75">
            <span>4 studio pilihan</span>
            <span>Jadwal real-time</span>
            <span>Pembayaran QRIS</span>
          </div>
        </div>
      </div>

      <div className="relative flex min-h-screen w-full items-center justify-center px-5 py-10 lg:w-[48%] lg:px-12">
        <div className="w-full max-w-[430px]">
          <div className="mb-8 flex items-center gap-2.5">
            <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-[#5147e5] text-white shadow-lg shadow-[#5147e5]/20"><Icon name="music" className="h-6 w-6" /></span>
            <span className="text-[26px] font-extrabold tracking-[-0.05em] text-[#17162a]">Studio<span className="text-[#5147e5]">in</span></span>
          </div>

          <div className="rounded-[28px] border border-[#e1e2e9] bg-white p-6 shadow-[0_24px_70px_rgba(30,27,80,.09)] sm:p-8">
            <span className="inline-flex rounded-full bg-[#f0efff] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.08em] text-[#5147e5]">Booking studio lebih mudah</span>
            <h1 className="mt-5 text-[30px] font-extrabold tracking-[-.04em]">Masuk ke akunmu</h1>
            <p className="mt-2 text-sm leading-6 text-[#777887]">Silakan masuk untuk mencari dan booking studio musik favoritmu.</p>

            <form onSubmit={submitLogin} className="mt-7" noValidate>
              <label className="block">
                <span className="text-xs font-extrabold text-[#29283a]">Username</span>
                <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#d9dae3] bg-[#f8f8fb] px-4 transition focus-within:border-[#6b63e7] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#5147e5]/8">
                  <Icon name="user" className="h-4 w-4 shrink-0 text-[#9192a0]" />
                  <input
                    value={username}
                    onChange={(event) => { setUsername(event.target.value); setError(""); }}
                    placeholder="Masukkan username"
                    autoComplete="username"
                    className="h-12 w-full bg-transparent text-sm font-semibold outline-none placeholder:font-medium placeholder:text-[#a0a1ad]"
                  />
                </div>
              </label>

              <label className="mt-5 block">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#29283a]">Password</span>
                  <button type="button" className="text-[11px] font-bold text-[#5147e5]">Lupa password?</button>
                </div>
                <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#d9dae3] bg-[#f8f8fb] px-4 transition focus-within:border-[#6b63e7] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#5147e5]/8">
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full border-[1.7px] border-[#9192a0] text-[8px] font-extrabold text-[#9192a0]">••</span>
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => { setPassword(event.target.value); setError(""); }}
                    placeholder="Masukkan password"
                    autoComplete="current-password"
                    className="h-12 w-full bg-transparent text-sm font-semibold outline-none placeholder:font-medium placeholder:text-[#a0a1ad]"
                  />
                </div>
              </label>

              {error && <p role="alert" className="mt-3 rounded-lg bg-[#fff0f0] px-3 py-2 text-[11px] font-bold text-[#bd3434]">{error}</p>}

              <button type="submit" className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#5147e5] py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#5147e5]/20 transition hover:bg-[#4037cb]">
                Masuk <Icon name="arrow" className="h-4 w-4" />
              </button>
            </form>

            <div className="my-5 flex items-center gap-3 text-[10px] font-semibold text-[#9a9ba7]"><span className="h-px flex-1 bg-[#e6e6ec]" />atau masuk dengan<span className="h-px flex-1 bg-[#e6e6ec]" /></div>
            <button onClick={() => onLogin("Pengguna Studioin")} className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#d6d7e0] bg-white py-3 text-sm font-extrabold transition hover:bg-[#f8f8fb]">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[conic-gradient(from_-45deg,#4285f4_0_25%,#34a853_0_50%,#fbbc05_0_75%,#ea4335_0)] text-[9px] font-extrabold text-white">G</span>
              Masuk dengan Google
            </button>
            <p className="mt-6 text-center text-xs font-medium text-[#7a7b89]">Belum punya akun? <button className="font-extrabold text-[#5147e5]">Buat akun baru</button></p>
          </div>
          <p className="mt-6 text-center text-[10px] font-medium leading-5 text-[#9697a3]">Dengan masuk, kamu menyetujui Syarat & Ketentuan dan Kebijakan Privasi Studioin.</p>
        </div>
      </div>
    </main>
  );
}

const studios: Studio[] = [
  {
    id: 1,
    name: "Chiaro Studio — Recording & Rehearsal",
    shortName: "Chiaro Studio",
    address: "Ruko Golden 8 Blok H No. 21, Gading Serpong",
    price: 90000,
    extra: "Konfirmasi langsung saat booking",
    hours: ["Senin–Jumat: 09.00–21.00 WIB", "Sabtu–Minggu: Tutup"],
    rating: "4.9",
    reviews: 104,
    distance: "1,2 km",
    tone: "from-[#172b28]",
    image: chiaroStudio,
    imagePosition: "center 55%",
  },
  {
    id: 2,
    name: "B MUSIC STUDIO",
    shortName: "B Music Studio",
    address: "Ruko Bolsena, Jl. Boulevard Raya Gading Serpong Blok F No. 2",
    price: 90000,
    extra: "Paket 3 jam: Rp250.000",
    hours: ["Senin–Sabtu: Buka 24 jam", "Minggu: 10.30–00.00 WIB"],
    rating: "4.8",
    reviews: 87,
    distance: "2,4 km",
    tone: "from-[#301d37]",
    image: bMusicStudio,
    imagePosition: "center 58%",
  },
  {
    id: 3,
    name: "3S Music Studio",
    shortName: "3S Music Studio",
    address: "Jl. Lestari 1 Blok D1A No. 11, Medang, Pagedangan",
    price: 120000,
    extra: "Paket 3 jam: Rp300.000",
    hours: ["Setiap hari: 08.00–23.30 WIB"],
    rating: "4.9",
    reviews: 128,
    distance: "3,1 km",
    tone: "from-[#241e45]",
    image: threeSMusicStudio,
    imagePosition: "center 62%",
  },
  {
    id: 4,
    name: "Dream Music Studio",
    shortName: "Dream Music Studio",
    address: "Ruko Bukit Serpong Mas Blok A1 No. 15, Serpong Utara",
    price: 60000,
    extra: "Jam berikutnya: Rp55.000/jam",
    hours: ["Senin–Kamis & Sabtu: 09.00–00.00 WIB", "Jumat: 13.00–00.00 WIB", "Minggu: 11.00–00.00 WIB"],
    rating: "4.7",
    reviews: 63,
    distance: "4,0 km",
    tone: "from-[#193137]",
    image: dreamMusicStudio,
    imagePosition: "center 58%",
  },
];

const dates = [
  { day: "Sel", date: "24", month: "Jun" },
  { day: "Rab", date: "25", month: "Jun" },
  { day: "Kam", date: "26", month: "Jun" },
  { day: "Jum", date: "27", month: "Jun" },
  { day: "Sab", date: "28", month: "Jun" },
];

const times = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
];

function rupiah(value: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
}

function bookingTotal(studio: Studio, duration: number) {
  if (duration === 3 && studio.id === 2) return 250000;
  if (duration === 3 && studio.id === 3) return 300000;
  return studio.price * duration;
}

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const icons: Record<IconName, React.ReactNode> = {
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    back: <path d="m15 18-6-6 6-6" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    music: <><path d="M9 18V5l10-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="16" cy="16" r="3" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    star: <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-2.9-5.6 2.9 1.1-6.3-4.6-4.4 6.3-.9L12 2.8Z" />,
    ticket: <path d="M4 5h16a1 1 0 0 1 1 1v3a3 3 0 0 0 0 6v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a3 3 0 0 0 0-6V6a1 1 0 0 1 1-1Z" />,
    upload: <><path d="M12 16V4m-4 4 4-4 4 4" /><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}

function Brand() {
  return (
    <button className="flex items-center gap-2" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#5147e5] text-white"><Icon name="music" className="h-5 w-5" /></span>
      <span className="text-xl font-extrabold tracking-[-0.04em] text-[#17162a]">Studio<span className="text-[#5147e5]">in</span></span>
    </button>
  );
}

function Header({ page, goHome, goBack, goAccount }: { page: Page; goHome: () => void; goBack: () => void; goAccount: () => void }) {
  const titles: Partial<Record<Page, string>> = { profile: "Profil Studio", booking: "Booking Studio", payment: "Detail & Pembayaran", history: "Riwayat Booking", account: "Akun Saya" };
  return (
    <header className="sticky top-0 z-40 border-b border-[#e7e8ef] bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[70px] max-w-6xl items-center justify-between px-5">
        {page === "home" ? <Brand /> : (
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="grid h-10 w-10 place-items-center rounded-full border border-[#e4e5eb] text-[#2b2a3b] transition hover:bg-[#f3f3f8]" aria-label="Kembali"><Icon name="back" /></button>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#8b8b9a]">Studioin</p>
              <h1 className="text-[15px] font-extrabold">{titles[page]}</h1>
            </div>
          </div>
        )}
        <div className="flex items-center gap-2">
          {page === "home" && <button onClick={() => goHome()} className="hidden rounded-full px-4 py-2 text-sm font-bold text-[#656578] md:block">Tentang kami</button>}
          <button onClick={goAccount} aria-label="Buka akun" className={`grid h-10 w-10 place-items-center rounded-full ${page === "account" ? "bg-[#5147e5] text-white" : "bg-[#f0f0ff] text-[#5147e5]"}`}><Icon name="user" className="h-4 w-4" /></button>
        </div>
      </div>
    </header>
  );
}

function Home({ onSelect }: { onSelect: (studio: Studio) => void }) {
  return (
    <main className="pb-28 md:pb-16">
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 md:grid-cols-[1fr_.9fr] md:items-center md:py-12">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#f0efff] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.1em] text-[#5147e5]">
              <span className="h-2 w-2 rounded-full bg-[#5147e5]" /> 4 studio di Gading Serpong
            </div>
            <h2 className="max-w-[590px] text-[39px] font-extrabold leading-[1.05] tracking-[-.045em] text-[#161524] md:text-[55px]">
              Latihan musik jadi <span className="text-[#5147e5]">lebih praktis.</span>
            </h2>
            <p className="mt-4 max-w-lg text-[14px] leading-6 text-[#6f7080] md:text-base">Band-mu tinggal datang dan main. Bandingkan studio, lihat jadwal kosong, lalu booking tanpa menunggu balasan chat.</p>
          </div>
          <div className="relative h-[250px] overflow-hidden rounded-[28px] md:h-[360px]">
            <img src={studioHero} alt="Ruangan studio musik" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#18162a]/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
              <div><p className="text-xs font-semibold text-white/65">Booking mulai dari</p><p className="mt-1 text-xl font-extrabold">Rp60.000 / jam</p></div>
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold backdrop-blur-md">Real-time slot</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[.14em] text-[#5147e5]">Pilih tempat latihanmu</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-.03em] md:text-[32px]">Studio musik tersedia</h2>
          </div>
          <span className="rounded-full border border-[#dedfe7] bg-white px-3 py-1.5 text-xs font-bold text-[#727383]">{studios.length} studio</span>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {studios.map((studio) => (
            <button key={studio.id} onClick={() => onSelect(studio)} className="group overflow-hidden rounded-[24px] border border-[#e1e2e8] bg-white text-left shadow-[0_8px_30px_rgba(25,23,55,.04)] transition hover:-translate-y-1 hover:border-[#b8b4ef] hover:shadow-[0_16px_40px_rgba(48,42,128,.1)]">
              <div className="grid sm:grid-cols-[190px_1fr]">
                <div className="relative h-44 overflow-hidden sm:h-full sm:min-h-[220px]">
                  <img src={studio.image} alt={`Ruangan ${studio.shortName}`} style={{ objectPosition: studio.imagePosition }} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${studio.tone} to-transparent opacity-45`} />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-extrabold text-[#4239be] backdrop-blur">Tersedia hari ini</span>
                </div>
                <div className="flex min-w-0 flex-col p-5">
                  <div className="flex items-center gap-1 text-xs font-extrabold text-[#d78c19]"><Icon name="star" className="h-3.5 w-3.5 fill-current" /> {studio.rating}<span className="font-medium text-[#9a9aa7]">({studio.reviews})</span></div>
                  <h3 className="mt-2 text-[18px] font-extrabold leading-tight tracking-[-.025em]">{studio.name}</h3>
                  <p className="mt-2 flex gap-1.5 text-xs leading-5 text-[#777887]"><Icon name="location" className="mt-0.5 h-3.5 w-3.5 shrink-0" /> <span>{studio.address}</span></p>
                  <div className="mt-auto flex items-end justify-between border-t border-[#efeff3] pt-4">
                    <div><span className="text-base font-extrabold">{rupiah(studio.price)}</span><span className="text-xs text-[#8e8f9b]"> / jam</span></div>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#f0efff] text-[#5147e5] transition group-hover:bg-[#5147e5] group-hover:text-white"><Icon name="arrow" className="h-4 w-4" /></span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5">
        <div className="grid gap-6 rounded-[28px] bg-[#17162a] p-6 text-white md:grid-cols-[1fr_1.3fr] md:p-10">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.13em] text-[#8d87ff]">Kenapa Studioin?</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-.03em]">Tidak ada lagi double booking.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[["01", "Jadwal real-time"], ["02", "Harga transparan"], ["03", "Bayar via QRIS"]].map((item) => <div key={item[0]} className="rounded-2xl bg-white/7 p-4"><span className="text-xs font-bold text-[#8d87ff]">{item[0]}</span><p className="mt-4 text-sm font-bold">{item[1]}</p></div>)}
          </div>
        </div>
      </section>
    </main>
  );
}

function Profile({ studio, onBook }: { studio: Studio; onBook: () => void }) {
  return (
    <main className="pb-32">
      <div className="mx-auto max-w-5xl md:px-5 md:py-7">
        <div className="relative h-[310px] overflow-hidden md:rounded-[28px] md:h-[430px]">
          <img src={studio.image} alt={`Ruangan ${studio.name}`} style={{ objectPosition: studio.imagePosition }} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131223]/85 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-5 right-5 text-white md:bottom-9 md:left-9">
            <div className="mb-3 flex items-center gap-2"><span className="rounded-full bg-[#5147e5] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.08em]">Buka</span><span className="text-xs font-semibold text-white/75">{studio.distance} dari pusat Gading Serpong</span></div>
            <h2 className="max-w-2xl text-[28px] font-extrabold leading-tight tracking-[-.04em] md:text-[42px]">{studio.name}</h2>
          </div>
        </div>

        <div className="grid gap-6 px-5 py-7 md:grid-cols-[1fr_300px] md:px-0 md:py-8">
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1 text-sm font-extrabold text-[#d78c19]"><Icon name="star" className="h-4 w-4 fill-current" /> {studio.rating}</span>
                <span className="text-sm font-semibold text-[#777887]">{studio.reviews} ulasan</span>
              </div>
              <p className="mt-4 flex gap-3 rounded-2xl border border-[#e3e4ea] bg-white p-4 text-sm leading-6 text-[#626372]"><Icon name="location" className="mt-0.5 h-5 w-5 shrink-0 text-[#5147e5]" /> {studio.address}</p>
            </div>
            <div>
              <h3 className="text-lg font-extrabold">Tentang studio</h3>
              <p className="mt-2 text-sm leading-7 text-[#696a79]">Ruang latihan nyaman untuk band, musisi solo, dan komunitas. Dilengkapi perangkat musik siap pakai serta peredam suara agar sesi latihan lebih fokus.</p>
            </div>
            <div>
              <h3 className="text-lg font-extrabold">Fasilitas</h3>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {["Full band set", "AC", "Sound system", "Area parkir"].map((facility) => <div key={facility} className="rounded-2xl border border-[#e3e4ea] bg-white p-4 text-xs font-bold"><span className="mb-3 grid h-8 w-8 place-items-center rounded-lg bg-[#f0efff] text-[#5147e5]"><Icon name="check" className="h-4 w-4" /></span>{facility}</div>)}
              </div>
            </div>
          </div>
          <aside className="h-fit rounded-[22px] border border-[#e0e1e8] bg-white p-5 shadow-[0_12px_35px_rgba(31,28,73,.07)]">
            <p className="text-xs font-semibold text-[#858694]">Tarif mulai</p>
            <p className="mt-1 text-2xl font-extrabold">{rupiah(studio.price)} <span className="text-xs font-medium text-[#888995]">/ jam</span></p>
            <p className="mt-3 rounded-xl bg-[#f5f4ff] p-3 text-xs font-bold text-[#5147e5]">{studio.extra}</p>
            <div className="my-4 h-px bg-[#ececf1]" />
            <div className="flex gap-2"><Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-[#5147e5]" /><div>{studio.hours.map((hour) => <p key={hour} className="mb-1 text-xs font-semibold leading-5 text-[#656675]">{hour}</p>)}</div></div>
            <button onClick={onBook} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#5147e5] px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#4037cb]">Pilih jadwal <Icon name="arrow" className="h-4 w-4" /></button>
          </aside>
        </div>
      </div>
    </main>
  );
}

function Booking({ studio, onContinue }: { studio: Studio; onContinue: (duration: number, time: string) => void }) {
  const [date, setDate] = useState("26");
  const [duration, setDuration] = useState(2);
  const [time, setTime] = useState("16:00");
  const bookedHours = [10, 11, 14];
  const closingHour = studio.id === 3 ? 23 : 22;

  const isUnavailable = (startTime: string, selectedDuration = duration) => {
    const startHour = Number(startTime.split(":")[0]);
    const requestedHours = Array.from({ length: selectedDuration }, (_, index) => startHour + index);
    return requestedHours.some((hour) => bookedHours.includes(hour)) || startHour + selectedDuration > closingHour;
  };

  const selectDuration = (nextDuration: number) => {
    setDuration(nextDuration);
    if (isUnavailable(time, nextDuration)) {
      const firstAvailable = times.find((slot) => !isUnavailable(slot, nextDuration));
      if (firstAvailable) setTime(firstAvailable);
    }
  };

  const endTime = `${String(Number(time.split(":")[0]) + duration).padStart(2, "0")}:00`;
  return (
    <main className="pb-40">
      <div className="mx-auto max-w-3xl px-5 py-7">
        <div className="mb-7 flex items-center gap-4 rounded-2xl bg-[#f0efff] p-4">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#5147e5] text-white"><Icon name="music" /></span>
          <div><p className="text-[10px] font-bold uppercase tracking-[.1em] text-[#7069d2]">Studio pilihan</p><h2 className="mt-0.5 font-extrabold">{studio.shortName}</h2></div>
        </div>
        <Step title="Pilih tanggal" number="1">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {dates.map((item) => <button key={item.date} onClick={() => setDate(item.date)} className={`min-w-[72px] rounded-2xl border px-3 py-3 text-center transition ${date === item.date ? "border-[#5147e5] bg-[#5147e5] text-white shadow-lg shadow-[#5147e5]/20" : "border-[#dfe0e7] bg-white"}`}><span className="block text-[10px] font-semibold opacity-70">{item.day}</span><span className="my-1 block text-lg font-extrabold">{item.date}</span><span className="block text-[10px] font-semibold opacity-70">{item.month}</span></button>)}
          </div>
        </Step>
        <Step title="Durasi sewa" number="2">
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((item) => <button key={item} onClick={() => selectDuration(item)} className={`rounded-xl border py-3 text-sm font-extrabold ${duration === item ? "border-[#5147e5] bg-[#f0efff] text-[#5147e5]" : "border-[#dfe0e7] bg-white"}`}>{item} Jam</button>)}
          </div>
          {duration === 3 && studio.extra.includes("3 jam") && <p className="mt-2 text-xs font-bold text-[#5147e5]">Harga paket 3 jam otomatis diterapkan.</p>}
          {duration === 3 && <p className="mt-2 text-xs font-medium leading-5 text-[#777887]">Jam mulai hanya dapat dipilih jika 3 slot berturut-turut masih kosong.</p>}
        </Step>
        <Step title="Pilih jam mulai" number="3">
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
            {times.map((item) => {
              const disabled = isUnavailable(item);
              const directlyBooked = bookedHours.includes(Number(item.split(":")[0]));
              return <button key={item} disabled={disabled} onClick={() => setTime(item)} className={`rounded-xl border px-2 py-3 text-sm font-extrabold ${disabled ? "cursor-not-allowed border-[#e6e6eb] bg-[#eeeef1] text-[#b2b2bb]" : time === item ? "border-[#5147e5] bg-[#5147e5] text-white" : "border-[#dfe0e7] bg-white"}`}>{item}<span className="mt-1 block text-[9px] font-medium">{disabled ? (directlyBooked ? "Penuh" : "Bentrok") : "Tersedia"}</span></button>;
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-[10px] font-semibold text-[#7d7e8c]"><span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-[#5147e5]" /> Terpilih</span><span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full border border-[#aaaab4]" /> Tersedia</span><span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-[#d9d9df]" /> Penuh / bentrok durasi</span></div>
        </Step>
      </div>
      <div className="fixed inset-x-0 bottom-[72px] z-30 border-t border-[#e0e1e8] bg-white/95 px-5 py-3 backdrop-blur md:bottom-0">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <div><p className="text-[10px] font-semibold text-[#7c7d8b]">Kam, {date} Jun · {time}–{endTime} ({duration} jam)</p><p className="mt-1 text-lg font-extrabold">{rupiah(bookingTotal(studio, duration))}</p></div>
          <button onClick={() => onContinue(duration, time)} className="rounded-xl bg-[#5147e5] px-6 py-3.5 text-sm font-extrabold text-white">Lanjut pembayaran</button>
        </div>
      </div>
    </main>
  );
}

function Step({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <section className="mb-8"><div className="mb-4 flex items-center gap-3"><span className="grid h-7 w-7 place-items-center rounded-full bg-[#17162a] text-xs font-extrabold text-white">{number}</span><h3 className="font-extrabold">{title}</h3></div>{children}</section>;
}

function Payment({ studio, duration, time, onDone }: { studio: Studio; duration: number; time: string; onDone: () => void }) {
  const [uploaded, setUploaded] = useState(false);
  return (
    <main className="pb-32">
      <div className="mx-auto max-w-2xl px-5 py-7">
        <div className="mb-5 flex items-center justify-between"><div><p className="text-xs text-[#777887]">Kode Booking</p><p className="font-extrabold">#STD-20260626</p></div><span className="rounded-full bg-[#fff2c9] px-3 py-1.5 text-[10px] font-extrabold text-[#916914]">Menunggu pembayaran</span></div>
        <div className="rounded-[22px] border border-[#e1e2e8] bg-white p-5">
          {[["Studio", studio.shortName], ["Jadwal & Durasi", `26 Jun · ${time} (${duration} jam)`], ["Total Tagihan", rupiah(bookingTotal(studio, duration))]].map(([label, value], index) => <div key={label} className={`flex items-center justify-between gap-4 py-3 text-sm ${index < 2 ? "border-b border-[#eeeef2]" : ""}`}><span className="text-[#7b7c89]">{label}</span><strong className={index === 2 ? "text-[#5147e5]" : "text-right"}>{value}</strong></div>)}
        </div>
        <div className="mt-5 rounded-[22px] border border-[#e1e2e8] bg-white p-6 text-center">
          <h3 className="font-extrabold">Scan QRIS Studio</h3>
          <p className="mt-1 text-xs text-[#858693]">NMID: ID102030405060 · {studio.shortName}</p>
          <div className="mx-auto mt-5 grid h-44 w-44 place-items-center rounded-2xl border-2 border-dashed border-[#a9aabd] bg-[#f7f7fa] p-4">
            <div className="qr-pattern grid h-full w-full place-items-center rounded-lg"><span className="rounded bg-white px-2 py-1 text-[10px] font-extrabold">QRIS</span></div>
          </div>
          <p className="mt-3 text-[10px] text-[#8b8c99]">Simpan atau scan via Mobile Banking & E-Wallet</p>
        </div>
        <div className="mt-5">
          <p className="mb-2 text-sm font-extrabold">Bukti pembayaran</p>
          <button onClick={() => setUploaded(true)} className={`flex w-full flex-col items-center rounded-2xl border-2 border-dashed p-5 transition ${uploaded ? "border-[#30a46c] bg-[#eaf9f1] text-[#237d53]" : "border-[#7770e7] bg-[#f5f4ff] text-[#5147e5]"}`}>
            <Icon name={uploaded ? "check" : "upload"} className="mb-2 h-6 w-6" />
            <span className="text-xs font-extrabold">{uploaded ? "bukti_transfer_qris.jpg (Siap dikirim)" : "Unggah foto / screenshot bukti bayar"}</span>
            <span className="mt-1 text-[10px] font-medium opacity-70">Admin akan memverifikasi dan mengonfirmasi jadwal Anda</span>
          </button>
        </div>
        <button disabled={!uploaded} onClick={onDone} className="mt-6 w-full rounded-xl bg-[#5147e5] py-4 text-sm font-extrabold text-white transition disabled:cursor-not-allowed disabled:bg-[#c8c6e7]">Kirim bukti pembayaran</button>
      </div>
    </main>
  );
}

function History({ studio, duration }: { studio: Studio; duration: number }) {
  return (
    <main className="pb-28">
      <div className="mx-auto max-w-3xl px-5 py-7">
        <div className="rounded-[22px] border border-[#cfd0f3] bg-[#f0efff] p-5"><p className="text-xs font-bold text-[#5147e5]">Total Transaksi Tercatat</p><p className="mt-2 text-2xl font-extrabold">{rupiah(bookingTotal(studio, duration))}</p><p className="mt-1 text-xs text-[#777887]">1 booking · Pembayaran QRIS</p></div>
        <div className="mt-5 rounded-[22px] border border-[#e0e1e7] bg-white p-5">
          <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-extrabold text-[#5147e5]">#STD-20260626</p><h3 className="mt-1 font-extrabold">{studio.shortName}</h3></div><span className="rounded-full bg-[#fff2c9] px-3 py-1.5 text-[10px] font-extrabold text-[#916914]">Menunggu verifikasi</span></div>
          <div className="my-4 h-px bg-[#eeeeF2]" />
          <div className="space-y-3 text-xs"><p className="flex justify-between gap-4"><span className="text-[#7d7e8b]">Jadwal</span><strong>Kam, 26 Jun · {duration} jam</strong></p><p className="flex justify-between gap-4"><span className="text-[#7d7e8b]">Metode bayar</span><strong>QRIS · Bukti dikirim</strong></p><p className="flex justify-between gap-4"><span className="text-[#7d7e8b]">Nominal</span><strong className="text-[#5147e5]">{rupiah(bookingTotal(studio, duration))}</strong></p></div>
        </div>
      </div>
    </main>
  );
}

function Account({ name, onLogout }: { name: string; onLogout: () => void }) {
  const initial = name.charAt(0).toUpperCase() || "S";

  return (
    <main className="pb-28">
      <div className="mx-auto max-w-3xl px-5 py-7">
        <section className="relative overflow-hidden rounded-[26px] bg-[#17162a] p-6 text-white sm:p-8">
          <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full bg-[#5147e5]/45 blur-2xl" />
          <div className="relative flex items-center gap-4">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#5147e5] text-2xl font-extrabold shadow-lg shadow-black/20">{initial}</span>
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold uppercase tracking-[.14em] text-[#aaa5ff]">Member Studioin</p>
              <h2 className="mt-1 truncate text-xl font-extrabold">{name}</h2>
              <p className="mt-1 text-xs font-medium text-white/60">studioin.user@email.com</p>
            </div>
          </div>
          <div className="relative mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/8 p-4"><p className="text-2xl font-extrabold">1</p><p className="mt-1 text-[10px] font-semibold text-white/60">Total booking</p></div>
            <div className="rounded-2xl bg-white/8 p-4"><p className="text-2xl font-extrabold">0</p><p className="mt-1 text-[10px] font-semibold text-white/60">Studio favorit</p></div>
          </div>
        </section>

        <section className="mt-6">
          <h3 className="mb-3 text-sm font-extrabold">Pengaturan akun</h3>
          <div className="overflow-hidden rounded-[22px] border border-[#e1e2e8] bg-white">
            {[
              { label: "Informasi pribadi", detail: "Nama, email, dan nomor telepon", icon: "user" as IconName },
              { label: "Riwayat booking", detail: "Lihat semua transaksi studio", icon: "ticket" as IconName },
              { label: "Alamat tersimpan", detail: "Atur lokasi utama kamu", icon: "location" as IconName },
            ].map((item, index) => (
              <button key={item.label} className={`flex w-full items-center gap-4 p-4 text-left transition hover:bg-[#f8f8fb] ${index < 2 ? "border-b border-[#ececf1]" : ""}`}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f0efff] text-[#5147e5]"><Icon name={item.icon} className="h-4 w-4" /></span>
                <span className="min-w-0 flex-1"><strong className="block text-sm">{item.label}</strong><span className="mt-1 block text-[10px] font-medium text-[#8a8b98]">{item.detail}</span></span>
                <Icon name="arrow" className="h-4 w-4 text-[#aaaab5]" />
              </button>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-[22px] border border-[#e1e2e8] bg-white p-5">
          <h3 className="text-sm font-extrabold">Butuh bantuan?</h3>
          <p className="mt-1 text-xs leading-5 text-[#7b7c89]">Hubungi tim Studioin jika kamu mengalami kendala saat melakukan booking atau pembayaran.</p>
          <button className="mt-4 rounded-xl border border-[#dcdde5] px-4 py-2.5 text-xs font-extrabold text-[#5147e5]">Hubungi bantuan</button>
        </section>

        <button onClick={onLogout} className="mt-6 w-full rounded-xl border border-[#efcaca] bg-white py-3.5 text-sm font-extrabold text-[#c33b3b] transition hover:bg-[#fff5f5]">Keluar dari akun</button>
        <p className="mt-4 text-center text-[10px] font-medium text-[#a0a1ac]">Studioin Prototype · Versi 1.0</p>
      </div>
    </main>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [accountName, setAccountName] = useState("Pengguna Studioin");
  const [page, setPage] = useState<Page>("home");
  const [selected, setSelected] = useState<Studio>(studios[2]);
  const [duration, setDuration] = useState(2);
  const [time, setTime] = useState("16:00");

  const navigate = (nextPage: Page) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const selectStudio = (studio: Studio) => {
    setSelected(studio);
    navigate("profile");
  };
  const goBack = () => {
    if (page === "profile") navigate("home");
    else if (page === "booking") navigate("profile");
    else if (page === "payment") navigate("booking");
    else navigate("home");
  };

  if (!isLoggedIn) return <Login onLogin={(username) => { setAccountName(username); setIsLoggedIn(true); }} />;

  return (
    <div className="min-h-screen bg-[#f7f7fa] text-[#181725] selection:bg-[#5147e5] selection:text-white">
      <Header page={page} goHome={() => navigate("home")} goBack={goBack} goAccount={() => navigate("account")} />
      {page === "home" && <Home onSelect={selectStudio} />}
      {page === "profile" && <Profile studio={selected} onBook={() => navigate("booking")} />}
      {page === "booking" && <Booking studio={selected} onContinue={(nextDuration, nextTime) => { setDuration(nextDuration); setTime(nextTime); navigate("payment"); }} />}
      {page === "payment" && <Payment studio={selected} duration={duration} time={time} onDone={() => navigate("history")} />}
      {page === "history" && <History studio={selected} duration={duration} />}
      {page === "account" && <Account name={accountName} onLogout={() => { setIsLoggedIn(false); setPage("home"); }} />}
      <nav className="fixed inset-x-0 bottom-0 z-50 flex h-[72px] items-center justify-around border-t border-[#e0e1e8] bg-white px-3 md:hidden">
        {[{ label: "Beranda", icon: "home" as IconName, target: "home" as Page }, { label: "Booking", icon: "ticket" as IconName, target: "history" as Page }, { label: "Akun", icon: "user" as IconName, target: "account" as Page }].map((item) => <button key={item.label} onClick={() => navigate(item.target)} className={`flex min-w-14 flex-col items-center gap-1 text-[10px] font-bold ${page === item.target ? "text-[#5147e5]" : "text-[#9999a6]"}`}><Icon name={item.icon} className="h-5 w-5" />{item.label}</button>)}
      </nav>
    </div>
  );
}
