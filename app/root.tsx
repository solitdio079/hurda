import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  Link,
  NavLink,
  isRouteErrorResponse,
  useRouteError,
} from "react-router";
import { useState } from "react";
import { Phone, MapPin, Menu, X } from "lucide-react";
import { phone, tel, whatsapp, services } from "./data";
import "./fonts.css";
import "./style.css";
import barlowLatin from "./fonts/barlow-condensed-700-latin.woff2?url";
import barlowLatinExt from "./fonts/barlow-condensed-700-latin-ext.woff2?url";
import manropeLatin from "./fonts/manrope-400-800-latin.woff2?url";
import manropeLatinExt from "./fonts/manrope-400-800-latin-ext.woff2?url";
import { FloatingContactActions } from "./components/contact-actions";
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-T88PJ6ZD"
        />
        <script src="/google-ads.js" />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18582855965"
        />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ce4936" />
        {[barlowLatin, barlowLatinExt, manropeLatin, manropeLatinExt].map((href) => (
          <link key={href} rel="preload" as="font" type="font/woff2" href={href} crossOrigin="anonymous" />
        ))}
        <Meta />
        <Links />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip" href="#icerik">
        İçeriğe geç
      </a>
      <div className="topline">
        <div className="wrap">
          <span>
            <MapPin size={14} /> Kastamonu Merkez ve çevre ilçelerde yerinde
            hurda alımı
          </span>
          <Link to="/hizmet-bolgeleri">Hizmet bölgelerimiz</Link>
        </div>
      </div>
      <header className="wrap header">
        <Link
          className="brand"
          to="/"
          aria-label="Sayar Metal – Kastamonu Hurdacı ana sayfa"
        >
          <img
            className="brand-symbol"
            src="/favicon.svg"
            width="52"
            height="52"
            alt=""
          />
          <span>
            KASTAMONU HURDACI
            <b>
              SAYAR METAL<span className="brand-dot">.</span>
            </b>
          </span>
        </Link>
        <div className="header-detail">
          <MapPin />
          <div>
            <strong>Adresten hurda alımı</strong>
            <span>Kastamonu ve ilçeleri</span>
          </div>
        </div>
        <a className="header-detail" href={tel}>
          <Phone />
          <div>
            <strong>Hurda alım hattı</strong>
            <span>{phone}</span>
          </div>
        </a>
        <Link className="btn" to="/iletisim">
          Alım talebi oluştur
        </Link>
      </header>
      <nav aria-label="Ana menü" className="nav">
        <div className="wrap">
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Menüyü aç veya kapat"
          >
            {open ? <X /> : <Menu />} Menü
          </button>
          <div
            className={"navlinks " + (open ? "opened" : "")}
            onClick={() => setOpen(false)}
          >
            <NavLink to="/" end>
              Ana Sayfa
            </NavLink>
            <a href="/#fiyat">Fiyat Al</a>
            <a href="/#hakkimizda">Hakkımızda</a>
            <a href="/#hizmetler">Hurda Alımı</a>
            <NavLink to="/hizmet-bolgeleri">Hizmet Bölgeleri</NavLink>
            <a href="/#sorular">Sık Sorulan Sorular</a>
            <NavLink to="/iletisim">İletişim</NavLink>
          </div>
          <a className="nav-call" href={tel}>
            <Phone size={17} /> {phone}
          </a>
        </div>
      </nav>
      <main id="icerik">
        <Outlet />
      </main>
      <footer>
        <div className="wrap footer-grid">
          <div>
            <Link className="brand" to="/">
              <img src="/favicon.svg" width="44" height="44" alt="" />
              <span>
                KASTAMONU HURDACI<b>SAYAR METAL.</b>
              </span>
            </Link>
            <p>Kastamonu’da metal hurda alımı için Sayar Metal’e ulaşın.</p>
          </div>
          <div>
            <h3>Hurda alımı</h3>
            {services.map((s) => (
              <Link key={s.slug} to={"/hizmetler/" + s.slug}>
                {s.name}
              </Link>
            ))}
          </div>
          <div>
            <h3>Bize ulaşın</h3>
            <a href={tel}>{phone}</a>
            <a href={whatsapp} target="_blank" rel="noreferrer">
              WhatsApp üzerinden görüşün
            </a>
            <Link to="/hizmet-bolgeleri">Kastamonu Merkez ve ilçeleri</Link>
            <p>Alım zamanı, miktar ve adres koşullarına göre planlanır.</p>
          </div>
        </div>
        <div className="wrap copyright">
          <span>
            © {new Date().getFullYear()} Sayar Metal · Kastamonu Hurdacı
          </span>
          <span>Kastamonu Merkez ve çevre ilçeler</span>
        </div>
      </footer>
      <FloatingContactActions />
    </>
  );
}
export function ErrorBoundary() {
  const e = useRouteError();
  return (
    <div className="wrap error">
      <h1>
        {isRouteErrorResponse(e) && e.status === 404
          ? "Sayfa bulunamadı"
          : "Bir sorun oluştu"}
      </h1>
      <p>Aradığınız sayfaya şu anda ulaşılamıyor.</p>
      <a className="btn" href="/">
        Ana sayfaya dön
      </a>
    </div>
  );
}
