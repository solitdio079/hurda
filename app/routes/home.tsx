import { ContactActions } from "../components/contact-actions";
import { Link } from "react-router";
import {
  Phone,
  MessageCircle,
  Truck,
  Scale,
  Banknote,
  Recycle,
  Check,
  MapPin,
} from "lucide-react";
import {
  services,
  districts,
  metaFor,
  whatsapp,
  tel,
  phone,
  origin,
  metalImage,
  metalImageSrcSet,
} from "../data";
import { QuoteGuide } from "../components/quote-guide";
export const meta = () =>
  metaFor(
    "Kastamonu Hurdacı | Sayar Metal – Adresten Hurda Alımı",
    "Kastamonu Merkez ve ilçelerinde bakır, kablo, demir, sarı ve alüminyum hurda alımı. Sayar Metal’i 0542 558 06 51’den arayın veya WhatsApp’tan fiyat sorun.",
  );
export default function Home() {
  return (
    <>
      <section className="hero">
        <picture>
          <source
            media="(max-width: 760px)"
            type="image/webp"
            srcSet="/images/hero-mobile-v2.webp"
          />
          <source
            type="image/webp"
            srcSet="/images/hero-1280.webp 1280w, /images/hero-wide-v2.webp 1920w"
            sizes="100vw"
          />
          <img
            src="/images/hero.jpg"
            width="1920"
            height="1080"
            alt=""
            fetchPriority="high"
          />
        </picture>
        <div className="hero-shade" />
        <div className="wrap hero-content">
          <span className="eyebrow light">SAYAR METAL · KASTAMONU</span>
          <h1>
            Kastamonu Hurdacı
            <br />
            <em>Adresten hurda alımı</em>
          </h1>
          <p>
            Kastamonu Merkez ve ilçelerinde bakır, kablo, demir, alüminyum ve
            sarı hurda alıyoruz. Fiyat için arayın veya WhatsApp’tan fotoğraf
            gönderin.
          </p>
          <ContactActions />
          <div className="hero-links">
            <a href="#fiyat">Hurdanıza fiyat alın</a>
            <Link to="/hizmet-bolgeleri">Alım bölgeleri</Link>
          </div>
        </div>
      </section>
      <section className="benefits wrap" aria-label="Alım hizmeti">
        <div>
          <Truck />
          <span>
            <strong>Adresinizden alım</strong>
            <small>Taşıma koşullarına göre planlama</small>
          </span>
        </div>
        <div>
          <Scale />
          <span>
            <strong>Şeffaf değerlendirme</strong>
            <small>Malzeme türüne göre açık teklif</small>
          </span>
        </div>
        <div>
          <Banknote />
          <span>
            <strong>Peşin ödeme</strong>
            <small>Tartım ve anlaşma sonrasında</small>
          </span>
        </div>
      </section>
      <QuoteGuide />
      <section className="section wrap" id="hizmetler">
        <div className="section-head">
          <div>
            <span className="eyebrow">HURDA ALIM HİZMETLERİMİZ</span>
            <h2>
              Hangi hurdaları
              <br />
              <em>alıyoruz?</em>
            </h2>
          </div>
          <p>
            Evinizde, iş yerinizde ya da atölyenizde biriken metalleri
            değerlendirin. Hurda türünüze uygun alım için bize ulaşın.
          </p>
        </div>
        <div className="service-grid">
          {services.map((s) => (
            <Link
              className="service-card"
              to={"/hizmetler/" + s.slug}
              key={s.slug}
            >
              <div className="service-image">
                <img
                  src={metalImage(s.image)}
                  srcSet={metalImageSrcSet(s.image)}
                  sizes="(max-width: 400px) calc(100vw - 36px), (max-width: 760px) calc((100vw - 52px) / 2), (max-width: 1180px) calc((100vw - 104px) / 3), 375px"
                  decoding="async"
                  alt={
                    s.short + " alım hizmetini temsil eden metal stok fotoğrafı"
                  }
                  loading="lazy"
                  width="600"
                  height="400"
                />
                <span>
                  <Recycle size={21} />
                </span>
              </div>
              <div className="service-copy">
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <span className="text-link">
                  Hizmeti inceleyin <span>+</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="about-section" id="hakkimizda">
        <div className="wrap about-grid">
          <div className="about-photo">
            <img
              src={metalImage("loading.jpg")}
              srcSet={metalImageSrcSet("loading.jpg")}
              sizes="(max-width: 760px) calc(100vw - 36px), (max-width: 1180px) calc((100vw - 125px) / 2), 550px"
              decoding="async"
              alt="Bir geri dönüşüm alanındaki hurda metaller"
              loading="lazy"
              width="700"
              height="800"
            />
            <div className="photo-label">
              <Recycle size={36} />
              <span>
                Bugünün hurdası.
                <br />
                <strong>Yarının kaynağı.</strong>
              </span>
            </div>
          </div>
          <div>
            <span className="eyebrow">SAYAR METAL · KASTAMONU</span>
            <h2>
              Hurda fiyatını
              <br />
              <em>nasıl belirliyoruz?</em>
            </h2>
            <p>
              Sayar Metal’de hurda fiyatını metalin türüne, saflığına,
              ağırlığına ve güncel piyasaya göre belirliyoruz. Fotoğraf, ilçe ve
              yaklaşık miktar ilk değerlendirme için yeterli.
            </p>
            <p>
              Adresinize araç erişimini ve yükleme koşullarını birlikte
              değerlendiriyoruz. Kesin teklifi yerinde inceleme ve tartımdan
              sonra veriyoruz.
            </p>
            <ul className="checks">
              <li>
                <Check /> Bakır, kablo, demir, alüminyum ve pirinç alımı
              </li>
              <li>
                <Check /> Alım öncesinde inceleme ve tartım
              </li>
              <li>
                <Check /> Anlaşma sonrası peşin ödeme
              </li>
            </ul>
            <a className="btn" href={tel}>
              <Phone size={18} />
              {phone}
            </a>
          </div>
        </div>
      </section>
      <section className="section wrap" id="surec">
        <div className="center">
          <span className="eyebrow">NASIL ÇALIŞIYORUZ?</span>
          <h2>
            Hurda alımı,<em> adım adım kolay.</em>
          </h2>
        </div>
        <div className="steps">
          {[
            {
              Icon: MessageCircle,
              title: "Bize ulaşın",
              text: "Hurda türünü, yaklaşık miktarını ve ilçenizi paylaşın.",
            },
            {
              Icon: Truck,
              title: "Alımı planlayalım",
              text: "Adres, araç erişimi ve size uygun zamanı görüşelim.",
            },
            {
              Icon: Scale,
              title: "Yerinde değerlendirelim",
              text: "Malzemeyi inceleyelim, tartalım ve teklifimizi paylaşalım.",
            },
            {
              Icon: Banknote,
              title: "Ödemenizi alın",
              text: "Anlaşma sonrasında peşin ödeme ile alımı tamamlayalım.",
            },
          ].map(({ Icon, title, text }) => (
            <div key={title}>
              <span className="step-icon">
                <Icon size={30} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="regions-banner">
        <div className="wrap">
          <div>
            <span className="eyebrow light">
              YAKININIZDAKİ HURDA ALIM HİZMETİ
            </span>
            <h2>
              Kastamonu’nun merkezinden
              <br />
              <em>çevre ilçelerine.</em>
            </h2>
            <p>
              Alımı bulunduğunuz bölge, hurda miktarı ve taşıma koşullarına göre
              planlıyoruz.
            </p>
            <Link to="/hizmet-bolgeleri" className="btn">
              Tüm hizmet bölgeleri
            </Link>
          </div>
          <div className="district-preview">
            {districts.slice(0, 8).map((d) => (
              <Link key={d} to="/hizmet-bolgeleri">
                <MapPin size={17} />
                {d}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section wrap faq-layout" id="sorular">
        <div>
          <span className="eyebrow">AKLINIZDA SORU KALMASIN</span>
          <h2>
            Hurda satmadan
            <br />
            <em>önce bilin.</em>
          </h2>
          <p>
            Malzemenizle ilgili bilgi almak için bize telefon veya WhatsApp
            üzerinden ulaşabilirsiniz.
          </p>
          <Link className="text-link" to="/iletisim">
            Bizimle iletişime geçin
          </Link>
        </div>
        <div className="faq">
          {[
            [
              "Hurda fiyatı nasıl belirlenir?",
              "Fiyat, metalin türüne, saflığına, miktarına ve güncel piyasa koşullarına göre değişir. Fotoğraf üzerinden ön bilgi verilebilir. Kesin teklif yerinde inceleme ve tartım sonrasında paylaşılır.",
            ],
            [
              "Hurdaları adresimden alıyor musunuz?",
              "Kastamonu Merkez ve çevre ilçeler için adresten alım görüşülebilir. İlçe, miktar ve yükleme koşulları paylaşıldıktan sonra alım planı netleşir.",
            ],
            [
              "Hangi hurda türlerini satabilirim?",
              "Bakır tel ve boru, elektrik kablosu, demir profil ve sac, alüminyum profil ve jant, pirinç musluk ve vana gibi metal hurdaları için bize ulaşabilirsiniz.",
            ],
            [
              "Ödeme ne zaman yapılır?",
              "Malzeme incelenip tartıldıktan ve alım teklifinde anlaşıldıktan sonra peşin ödeme yapılır.",
            ],
            [
              "Alımdan önce nasıl hazırlık yapmalıyım?",
              "Metalleri türlerine göre ayırın, birkaç fotoğraf çekin ve yaklaşık miktarı belirleyin. Araç erişimi ile yükleme koşullarını önceden paylaşın.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span>+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="cta">
        <div className="wrap">
          <div>
            <span className="eyebrow light">HURDANIZ BEKLEMESİN</span>
            <h2>Kastamonu’da hurda mı satacaksınız?</h2>
            <p>
              Fotoğrafla birlikte ilçenizi ve yaklaşık miktarı yazın. Adresten
              alım için uygun zamanı görüşelim.
            </p>
          </div>
          <a
            className="btn btn-white"
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={21} /> WhatsApp’tan fotoğraf gönder
          </a>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Sayar Metal",
            alternateName: "Kastamonu Hurdacı",
            url: origin,
            telephone: tel.slice(4),
            logo: origin + "/logo.svg",
            areaServed: { "@type": "AdministrativeArea", name: "Kastamonu" },
            description:
              "Kastamonu’da metal hurda alımı ve adresten alım planlama.",
          }),
        }}
      />
    </>
  );
}
