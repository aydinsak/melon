import type { Metadata } from "next";
import { GREENHOUSE_LOCATION } from "@/lib/location";
import { getWhatsAppInquiryUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Kontak & Lokasi — Athalla Farm",
  description:
    "Tanyakan ketersediaan Melon Inthanon Athalla Farm melalui WhatsApp dan lihat lokasi greenhouse kami di Pamanukan, Subang, Jawa Barat.",
  openGraph: {
    title: "Kontak & Lokasi — Athalla Farm",
    description:
      "Tanyakan ketersediaan Melon Inthanon Athalla Farm melalui WhatsApp dan lihat lokasi greenhouse kami di Pamanukan, Subang, Jawa Barat.",
    images: [
      {
        url: "/images/og-athalla-farm.jpg?v=2",
        width: 1200,
        height: 630,
        alt: "Melon Inthanon dari Athalla Farm di dalam greenhouse keluarga",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kontak & Lokasi — Athalla Farm",
    description:
      "Tanyakan ketersediaan Melon Inthanon Athalla Farm melalui WhatsApp dan lihat lokasi greenhouse kami di Pamanukan, Subang, Jawa Barat.",
    images: ["/images/og-athalla-farm.jpg?v=2"],
  },
};

export default function ContactPage() {
  const whatsappUrl = getWhatsAppInquiryUrl();

  return (
    <>
      {/* 1. Bagian kontak hijau tua dengan satu CTA WhatsApp */}
      <section className="contact contact--page-hero" aria-labelledby="kontak-heading">
        <div className="container contact__inner">
          <h1 id="kontak-heading" className="contact__title">
            Tertarik mencoba Inthanon?
          </h1>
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

      {/* 2. Lokasi Greenhouse & Denah Peta */}
      <section className="location" aria-labelledby="lokasi-heading">
        <div className="container location__grid">
          <div className="location__info">
            <h2 id="lokasi-heading" className="location__title">
              Lokasi greenhouse
            </h2>
            <p className="location__address">{GREENHOUSE_LOCATION.areaLabel}</p>
            <p className="location__note">{GREENHOUSE_LOCATION.note}</p>

            <div className="location__action">
              <a
                href={GREENHOUSE_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button cta-button--dark"
              >
                <span>Buka di Google Maps</span>
                <span className="cta-button__arrow" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </div>
          </div>

          <div className="location__map-card">
            <iframe
              title={`Peta lokasi ${GREENHOUSE_LOCATION.areaLabel} — Greenhouse Athalla Farm`}
              src={GREENHOUSE_LOCATION.embedUrl}
              referrerPolicy="no-referrer-when-downgrade"
              className="location__iframe"
            />
          </div>
        </div>
      </section>
    </>
  );
}
