import Image from "next/image";
import { getWhatsAppInquiryUrl } from "@/lib/whatsapp";

export default function HomePage() {
  const whatsappUrl = getWhatsAppInquiryUrl();

  return (
    <div className="page-shell">
      <a className="skip-link" href="#konten-utama">
        Langsung ke konten utama
      </a>

      {/* 1. Header krem dengan teks Athalla Farm di kiri */}
      <header className="site-header">
        <div className="container site-header__inner">
          <span className="brand-wordmark">Athalla Farm</span>
        </div>
      </header>

      <main id="konten-utama" tabIndex={-1}>
        {/* 2. Hero dengan latar greenhouse di sisi kanan & gradasi hijau tua di kiri */}
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero__media" aria-hidden="true">
            <Image
              src="/images/hero-greenhouse-desktop.jpg"
              alt=""
              fill
              priority
              quality={90}
              sizes="(min-width: 1200px) 68vw, (min-width: 768px) 72vw, 1px"
              className="hero__image hero__image--desktop"
            />
            <div className="hero__scrim" />
          </div>

          <div className="container hero__content">
            <div className="hero__copy">
              <h1 id="hero-heading" className="hero__title">
                Melon Inthanon dari kebun keluarga
              </h1>
              <p className="hero__description">
                Dirawat di dalam greenhouse keluarga dengan fokus penuh pada satu
                varietas pilihan—berkulit jaring keemasan, beraroma lembut, dan
                manis alami dalam panen skala kecil.
              </p>
            </div>
          </div>

          {/* Potongan foto khusus layar sempit agar melon utuh tetap terlihat jelas */}
          <div className="hero__mobile-media">
            <Image
              src="/images/hero-greenhouse-mobile.jpg"
              alt="Deretan tanaman dan buah Melon Inthanon kuning keemasan di dalam greenhouse Athalla Farm"
              width={864}
              height={1152}
              priority
              quality={90}
              sizes="100vw"
              className="hero__mobile-image"
            />
          </div>
        </section>

        {/* 3. Satu blok "Kenali Inthanon" dengan foto detail di kiri dan teks di kanan */}
        <section className="about" aria-labelledby="kenali-heading">
          <div className="container about__grid">
            <figure className="about__figure">
              <Image
                src="/images/inthanon-harvest.webp"
                alt="Melon Inthanon berkulit kuning keemasan dan berjaring, dipegang dengan tangan di dalam greenhouse"
                width={1086}
                height={1448}
                sizes="(min-width: 1024px) 26rem, (min-width: 768px) 40vw, (min-width: 480px) 26rem, calc(100vw - 4rem)"
                className="about__image"
              />
            </figure>

            <div className="about__body">
              <h2 id="kenali-heading" className="about__title">
                Kenali Inthanon
              </h2>
              <p className="about__text">
                Inthanon adalah varietas melon berkulit kuning keemasan dengan
                jaring halus dan daging buah hijau muda yang segar. Saat baru
                dipetik, teksturnya renyah dengan manis yang bersih, lalu
                perlahan menjadi semakin lembut dan berair bila disimpan
                beberapa hari di suhu ruang.
              </p>
              <p className="about__text">
                Di Athalla Farm, kami memilih merawat satu varietas saja di
                dalam greenhouse keluarga. Dengan skala tanam yang kecil dan
                terkendali, setiap tanaman bisa kami pantau dari hari ke hari
                hingga buah siap dipetik.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Bagian kontak hijau tua dengan satu CTA WhatsApp */}
        <section className="contact" aria-labelledby="kontak-heading">
          <div className="container contact__inner">
            <h2 id="kontak-heading" className="contact__title">
              Tertarik mencoba Inthanon?
            </h2>
            <p className="contact__description">
              Panen kami hadir bertahap dalam jumlah terbatas. Tanyakan jadwal
              panen dan ketersediaan buah terbaru langsung melalui WhatsApp.
            </p>

            <div className="contact__action">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-button"
                >
                  <span>Tanya ketersediaan</span>
                  <span className="cta-button__arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </a>
              ) : (
                <>
                  <button
                    type="button"
                    disabled
                    className="cta-button cta-button--disabled"
                    aria-describedby="cta-status-note"
                  >
                    <span>Tanya ketersediaan</span>
                  </button>
                  <p id="cta-status-note" className="contact__status">
                    Kontak WhatsApp belum tersedia saat ini. Silakan kembali
                    beberapa saat lagi untuk menanyakan ketersediaan panen.
                  </p>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* 5. Footer minimalis senada bagian kontak dengan stempel logo */}
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div className="site-footer__brand">
            <Image
              src="/images/athalla-farm-badge.png"
              alt="Logo Athalla Farm — Premium Melon Inthanon"
              width={48}
              height={48}
              sizes="48px"
              className="site-footer__badge"
            />
            <p className="site-footer__copyright">
              &copy; {new Date().getFullYear()} Athalla Farm.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
