import Image from "next/image";
import {
  ArrowUpRight,
  BarChart3,
  Brain,
  Coffee,
  LineChart,
  Rocket,
  Search,
  Sprout,
  Gem,
  Clock,
  Landmark,
  Clapperboard,
} from "lucide-react";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { InstagramIcon, TiktokIcon, YoutubeIcon } from "@/components/Icons";
import { LYNK, products, rupiah, socials, support } from "@/lib/data";

const socialIcon = {
  Instagram: InstagramIcon,
  TikTok: TiktokIcon,
  YouTube: YoutubeIcon,
} as const;

const ticker = [
  "MOMENTUM",
  "VALUE",
  "GROWTH",
  "AI",
  "JURNAL KE MULTIBAGGER",
  "DEEP ANALYST",
  "DATA & LOGIKA",
  "DUNIA PERSILATAN",
];

const pillars = [
  {
    icon: Rocket,
    title: "Momentum",
    text: "Membaca arah dan kekuatan pergerakan harga untuk menemukan saham yang sedang bergerak.",
  },
  {
    icon: Gem,
    title: "Value",
    text: "Menilai apakah harga yang dibayar sepadan dengan nilai bisnis yang sebenarnya.",
  },
  {
    icon: Sprout,
    title: "Growth",
    text: "Mencari perusahaan yang bisnis dan labanya tumbuh, bahan bakar menuju multibagger.",
  },
  {
    icon: Brain,
    title: "AI",
    text: "Memanfaatkan AI untuk mempercepat riset, merapikan data, dan menajamkan analisis.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <Reveal />

      <main>
        {/* ===== HERO ===== */}
        <section id="home" className="hero">
          <div className="hero__sun" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="container hero__inner">
            <div className="hero__text">
              <p className="eyebrow">
                <span className="dot" /> S. EDWARD · FULL TIME INVESTOR
              </p>
              <h1 className="display">
                EDUKASI SAHAM
                <br />
                <span className="gold">DATA &amp; LOGIKA</span>
                <br />
                JURNAL KE <span className="gold">MULTIBAGGER</span>
              </h1>
              <p className="lead">
                Update sans dunia persilatan 🌏📈 — momentum × value × growth ×
                AI, dikupas dengan pengalaman 7 tahun+ sebagai investor dan 2
                tahun+ di bursa.
              </p>
              <div className="hero__cta">
                <a className="btn btn--gold" href="#produk">
                  Lihat Produk <ArrowUpRight size={18} />
                </a>
                <a
                  className="btn btn--ghost"
                  href="https://instagram.com/sigembulogic"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon className="ico" /> @sigembulogic
                </a>
              </div>
              <ul className="chips" aria-label="Sorotan">
                <li>📚 Full Time Investor</li>
                <li>🔍 Deep Analyst</li>
                <li>⏳ 7yr+ Exp</li>
                <li>🏦 2yr+ d&apos;Bursa</li>
              </ul>
            </div>

            <div className="hero__visual">
              <div className="halo" aria-hidden="true" />
              <Image
                className="hero__photo"
                src="/img/edward-half.webp"
                alt="S. Edward, pemilik @sigembulogic"
                width={480}
                height={715}
                priority
                sizes="(max-width: 900px) 88vw, 560px"
              />
              <Image
                className="hero__fish float"
                src="/img/ikan.webp"
                alt="Maskot ikan emas SIGEMBULOGIC"
                width={900}
                height={609}
                sizes="(max-width: 900px) 40vw, 260px"
              />
            </div>
          </div>
          <a href="#tentang" className="scroll-hint" aria-label="Scroll ke bawah">
            <span />
          </a>
        </section>

        {/* ===== TICKER ===== */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
              <span key={i}>
                {t} <em>✦</em>
              </span>
            ))}
          </div>
        </div>

        {/* ===== TENTANG ===== */}
        <section id="tentang" className="section section--about">
          <div className="container">
            <div className="section__head reveal">
              <p className="kicker">Tentang</p>
              <h2 className="h2">
                S. Edward <span className="gold">a.k.a. Si Gembul Logic</span>
              </h2>
              <p className="sub">
                Full time investor yang mencatat perjalanan menuju multibagger
                secara terbuka, dengan data dan logika sebagai kompas.
              </p>
            </div>

            <div className="roles">
              <article className="card role reveal">
                <div className="role__icon">
                  <Landmark />
                </div>
                <h3>Full Time Investor</h3>
                <p>
                  Menjadikan investasi saham sebagai pekerjaan utama — 7 tahun+
                  pengalaman, dan 2 tahun+ aktif di bursa.
                </p>
              </article>
              <article className="card role reveal" style={{ transitionDelay: ".08s" }}>
                <div className="role__icon">
                  <Search />
                </div>
                <h3>Deep Analyst</h3>
                <p>
                  Membedah saham secara mendalam, dari data, logika, hingga
                  catatan jurnal yang bisa dipelajari bersama.
                </p>
              </article>
              <article className="card role reveal" style={{ transitionDelay: ".16s" }}>
                <div className="role__icon">
                  <Clapperboard />
                </div>
                <h3>Content Creator</h3>
                <p>
                  Berbagi edukasi dan update sans dunia persilatan lewat
                  Instagram, TikTok, dan YouTube.
                </p>
              </article>
            </div>

            <dl className="stats reveal">
              <div>
                <dt>7yr+</dt>
                <dd>Pengalaman investasi</dd>
              </div>
              <div>
                <dt>2yr+</dt>
                <dd>Di bursa</dd>
              </div>
              <div>
                <dt>4</dt>
                <dd>Pilar: Momentum, Value, Growth, AI</dd>
              </div>
              <div>
                <dt>1</dt>
                <dd>Tujuan: Jurnal ke Multibagger</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ===== PILAR ===== */}
        <section id="pilar" className="section section--pillars">
          <div className="container">
            <div className="section__head reveal">
              <p className="kicker">Pendekatan</p>
              <h2 className="h2">
                Momentum <span className="gold">×</span> Value{" "}
                <span className="gold">×</span> Growth{" "}
                <span className="gold">×</span> AI
              </h2>
              <p className="sub">
                Empat lensa yang dipadukan untuk memilih saham dengan lebih
                terukur.
              </p>
            </div>
            <div className="pillars">
              {pillars.map((p, i) => (
                <article
                  key={p.title}
                  className="card pillar reveal"
                  style={{ transitionDelay: `${i * 0.07}s` }}
                >
                  <span className="pillar__no">0{i + 1}</span>
                  <p.icon className="pillar__ico" />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== PRODUK ===== */}
        <section id="produk" className="section section--products">
          <div className="container">
            <div className="section__head reveal">
              <p className="kicker">Produk &amp; Edukasi</p>
              <h2 className="h2">
                Pilih <span className="gold">Jalurmu</span>
              </h2>
              <p className="sub">
                Semua produk dibeli lewat halaman resmi Lynk @sigembulogic.
              </p>
            </div>

            <div className="products">
              {products.map((p, i) => {
                const off = p.original
                  ? Math.round((1 - p.price / p.original) * 100)
                  : 0;
                return (
                  <a
                    key={p.href}
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`card product reveal ${p.featured ? "product--featured" : ""} ${p.upcoming ? "product--upcoming" : ""}`}
                    style={{ transitionDelay: `${(i % 3) * 0.07}s` }}
                  >
                    <div className="product__media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.image}
                        alt={p.title}
                        width={302}
                        height={302}
                        loading={i < 3 ? "eager" : "lazy"}
                        referrerPolicy="no-referrer"
                      />
                      <div className="product__top">
                        <span className="badge">{p.tag}</span>
                        {off > 0 && <span className="badge badge--off">-{off}%</span>}
                      </div>
                    </div>
                    <div className="product__body">
                    <h3>{p.title}</h3>
                    <div className="product__price">
                      <strong>{rupiah(p.price)}</strong>
                      {p.original && <s>{rupiah(p.original)}</s>}
                    </div>
                    <span className="product__go">
                      {p.upcoming ? "Lihat" : "Beli sekarang"}{" "}
                      <ArrowUpRight size={16} />
                    </span>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="support reveal">
              <div className="support__title">
                <Coffee size={22} />
                <div>
                  <h3>Suka kontennya? Traktir kopi ☕️</h3>
                  <p>Dukungan kecilmu bikin konten edukasi terus jalan.</p>
                </div>
              </div>
              <div className="support__btns">
                {support.map((s) => (
                  <a
                    key={s.href}
                    className="btn btn--ghost"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="support__thumb"
                      src={s.image}
                      alt=""
                      width={36}
                      height={36}
                      referrerPolicy="no-referrer"
                    />
                    {s.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== UNDANGAN ===== */}
        <section id="undangan" className="section section--invite">
          <div className="container invite">
            <div className="invite__copy reveal">
              <p className="kicker">Undangan Spesial</p>
              <h2 className="h2">
                One Last <span className="gold">Masa Tanam</span>
              </h2>
              <p className="sub">
                Satu musim tanam terakhir di dunia persilatan, dari akhir 2026
                sampai awal 2027. Ikuti terus @sigembulogic supaya tidak
                ketinggalan jurnal dan update terbarunya.
              </p>
              <div className="invite__meta">
                <span>
                  <LineChart size={18} /> Dunia Persilatan
                </span>
                <span>
                  <Clock size={18} /> Akhir 2026 – Awal 2027
                </span>
                <span>
                  <BarChart3 size={18} /> Jurnal ke Multibagger
                </span>
              </div>
              <a
                className="btn btn--gold"
                href="https://instagram.com/sigembulogic"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ikuti Update-nya <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="ticket reveal" role="img" aria-label="Tiket undangan One Last Masa Tanam by @sigembulogic">
              <div className="ticket__img">
                <Image
                  src="/img/undangan.jpg"
                  alt=""
                  width={570}
                  height={600}
                  sizes="(max-width: 900px) 90vw, 440px"
                />
              </div>
              <div className="ticket__body">
                <p className="ticket__to">NETIZEN &amp; FOLLOWERS</p>
                <p className="ticket__handle">@sigembulogic</p>
                <hr />
                <p className="ticket__invited">YOU ARE INVITED TO</p>
                <p className="ticket__title">
                  ONE LAST <span>MASA TANAM</span>
                </p>
                <p className="ticket__by">
                  by{" "}
                  <Image src="/img/ikan.webp" alt="" width={36} height={24} />{" "}
                  @SIGEMBULOGIC
                </p>
                <div className="ticket__foot">
                  <div>
                    <small>LOCATION</small>
                    <b>📉 DUNIA PERSILATAN 📈</b>
                  </div>
                  <div className="ticket__date">
                    <b>AKHIR 2026</b>
                    <b>– AWAL 2027</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== SOSMED ===== */}
        <section id="sosmed" className="section section--social">
          <div className="container">
            <div className="section__head reveal">
              <p className="kicker">Content Creator</p>
              <h2 className="h2">
                Ikuti <span className="gold">@sigembulogic</span>
              </h2>
              <p className="sub">Edukasi, jurnal, dan update setiap hari.</p>
            </div>
            <div className="socials">
              {socials.map((s, i) => {
                const Ico = socialIcon[s.name];
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card social reveal"
                    style={{ transitionDelay: `${i * 0.08}s` }}
                  >
                    <span className="social__ico">
                      <Ico />
                    </span>
                    <span>
                      <b>{s.name}</b>
                      <small>{s.handle}</small>
                    </span>
                    <ArrowUpRight className="social__arrow" size={20} />
                  </a>
                );
              })}
            </div>
            <div className="allinks reveal">
              <a
                className="btn btn--gold"
                href={LYNK}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka semua link di Lynk <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand">
            <Image src="/img/ikan.webp" alt="" width={90} height={61} />
            <div>
              <b>SIGEMBULOGIC</b>
              <p>© 2026 S. Edward. All rights reserved.</p>
            </div>
          </div>
          <nav className="footer__links" aria-label="Footer">
            <a href="#tentang">Tentang</a>
            <a href="#produk">Produk</a>
            <a href="#undangan">Undangan</a>
            <a href="#sosmed">Sosmed</a>
          </nav>
          <div className="footer__soc">
            {socials.map((s) => {
              const Ico = socialIcon[s.name];
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                >
                  <Ico />
                </a>
              );
            })}
          </div>
        </div>
        <p className="container disclaimer">
          Konten bersifat edukasi dan catatan pribadi, bukan ajakan atau
          rekomendasi untuk membeli atau menjual saham. Investasi mengandung
          risiko; lakukan riset dan keputusan sendiri.
        </p>
      </footer>
    </>
  );
}
