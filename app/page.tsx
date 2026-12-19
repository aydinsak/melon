import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero dengan latar greenhouse di sisi kanan & gradasi hijau tua di kiri */}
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
              Melon Inthanon
              <br />
              dari Athalla Farm
            </h1>
            <p className="hero__description">
              Berbalut kulit kuning keemasan dengan daging buah hijau muda yang
              renyah dan menyegarkan. Ditanam dengan penuh perhatian untuk
              menghadirkan rasa manis alami dalam setiap gigitan.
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

      {/* 2. Blok "Kenali Inthanon" dengan foto detail di kiri dan teks di kanan */}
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
              Dikenal sebagai Golden Emerald pertama di Asia, Inthanon merupakan
              varietas melon yang dikembangkan oleh Rijk Zwaan, perusahaan benih
              asal Belanda. Keunikannya terletak pada perpaduan kulit berwarna
              kuning keemasan dengan jaring-jaring halus dan daging buah hijau
              muda menyerupai zamrud. Saat baru dipetik, teksturnya renyah
              dengan rasa manis yang menyegarkan. Seiring waktu, daging buahnya
              perlahan menjadi lebih lembut dan berair.
            </p>

            <div className="about__cta">
              <Link href="/kontak" className="text-link">
                <span className="text-link__label">
                  Lihat lokasi greenhouse
                </span>
                <span className="text-link__arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
