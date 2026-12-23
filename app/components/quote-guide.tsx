import { useState } from "react";
import { Link } from "react-router";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { services, whatsapp } from "../data";

const guide = [
  [
    "Bakır",
    "Tel, boru veya lama mı?",
    "Soyma bakır ile karışık bakırı ayrı ayrı gösterin. Varsa üzerindeki kaplamayı da fotoğrafa ekleyin.",
  ],
  [
    "Kablo",
    "Kablonun içi bakır mı, alüminyum mu?",
    "Kablonun kalınlığını ve varsa açık ucunu gösterin. Fotoğraf için kabloyu soymanız gerekmez.",
  ],
  [
    "Demir",
    "Profil, sac veya inşaat demiri mi?",
    "En uzun parçanın boyunu ve kamyonun yükleme alanına ne kadar yaklaşabildiğini yazın.",
  ],
  [
    "Alüminyum",
    "Profil, levha veya jant mı?",
    "Üzerindeki plastik ve demir parçalar görünürse malzemenizi daha iyi değerlendirebiliriz.",
  ],
  [
    "Pirinç",
    "Musluk, vana veya bağlantı parçası mı?",
    "Sarı hurdanın tamamını ve varsa üzerindeki çelik bağlantıları yakından gösterin.",
  ],
  [
    "Toplu hurda",
    "Atölye, depo veya iş yeri mi?",
    "Malzemeleri ve yükleme alanını gösteren geniş bir fotoğraf çekin. Kat ve araç girişi bilgilerini ekleyin.",
  ],
] as const;

export function QuoteGuide() {
  const [index, setIndex] = useState(0);
  const [metal, question, tip] = guide[index];
  const service = services[index];
  const text =
    "Merhaba Sayar Metal, " +
    service.name.toLocaleLowerCase("tr-TR") +
    " için fiyat almak istiyorum.\nİlçem: …\nYaklaşık miktar: …";
  return (
    <section className="quote-guide" id="fiyat" aria-labelledby="quote-title">
      <div className="wrap quote-layout">
        <div>
          <span className="eyebrow">FİYAT TEKLİFİ</span>
          <h2 id="quote-title">Hangi hurdayı satmak istiyorsunuz?</h2>
          <p>
            Metal türünü seçin. Teklif için hangi bilgilerin gerektiğini görün.
          </p>
          <div className="metal-choices" role="group" aria-label="Hurda türü">
            {guide.map(([name], i) => (
              <button
                type="button"
                key={name}
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="quote-detail">
          <div aria-live="polite" aria-atomic="true">
            <span className="eyebrow">{metal}</span>
            <h3>{question}</h3>
            <p>{tip}</p>
          </div>
          <a
            className="btn"
            href={whatsapp + "?text=" + encodeURIComponent(text)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={19} /> WhatsApp’tan fiyat sor
          </a>
          <Link className="guide-link" to={"/hizmetler/" + service.slug}>
            {service.name}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
