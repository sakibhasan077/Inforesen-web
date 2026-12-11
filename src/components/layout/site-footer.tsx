import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "Address & Email",
    items: [
      { label: "Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh" },
      { label: "info@clvnmy.com", href: "mailto:info@clvnmy.com" },
    ],
  },
  {
    title: "Quick Links",
    items: [
      { label: "Home", href: "#top" },
      { label: "Services", href: "#services" },
      { label: "Sign Up" },
    ],
  },
  {
    title: "Help",
    items: [
      { label: "API" },
      { label: "Payment Method", href: "#payment-gateways" },
      { label: "Blog", href: "#blog" },
      { label: "Tutorial Video" },
    ],
  },
  {
    title: "Our Services",
    items: [
      { label: "Facebook SMM Panel" },
      { label: "YouTube SMM Channel" },
      { label: "TikTok SMM Channel" },
      { label: "X (Twitter) SMM Channel" },
      { label: "Telegram SMM Channel" },
      { label: "Spotify SMM Channel" },
    ],
  },
  {
    title: "Service Area",
    items: [
      { label: "SMM Panel BD" },
      { label: "SMM Panel UK" },
      { label: "SMM Panel India" },
      { label: "SMM Panel Indonesia" },
      { label: "SMM Panel Thailand" },
      { label: "SMM Panel Pakistan" },
    ],
  },
];

const socialPlatforms = [
  { label: "Facebook", src: "platform-facebook.webp" },
  { label: "Instagram", src: "platform-instagram.webp" },
  { label: "YouTube", src: "platform-youtube.webp" },
  { label: "V", src: "platform-threads.webp" },
  { label: "TikTok", src: "platform-tiktok.webp" },
  { label: "Telegram", src: "platform-telegram.webp" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer__content">
        <div className="site-footer__brand-row">
          <div className="site-footer__brand">
            <Link href="#top" aria-label="Inforisen home">
              <Image
                src="/images/footer-logo.png"
                alt="Inforisen"
                width={280}
                height={53}
                className="site-footer__logo "
              />

            </Link>
            <p>
              We are a wholesale SMM panel service provider offering
              cost-effective and genuine panels without bots or fake content.
            </p>
          </div>
          <div className="site-footer__social">
            <p>Follow Us On Social Media</p>
            <div className="site-footer__social-list">
              {socialPlatforms.map((platform) => (
                <button
                  aria-label={platform.label}
                  className="site-footer__social-button"
                  key={platform.label}
                  title={platform.label}
                  type="button"
                >
                  <Image
                    src={`/images/platform-social-icon/${platform.src}`}
                    alt=""
                    width={20}
                    height={20}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="site-footer__divider" />

        <nav className="site-footer__columns" aria-label="Footer navigation">
          {columns.map((column) => (
            <section className="site-footer__column" key={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.items.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <Link href={item.href}>{item.label}</Link>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>

        <div className="site-footer__divider site-footer__divider--legal" />

        <div className="site-footer__legal">
          <p>
            © Copyright 2026 Inforisen | Owned and Operated by IT-SFM | Trade
            License: TRAD/D-RO/201812/2023
          </p>
          <div>
            <span>Privacy Policy</span>
            <span>Terms &amp; Conditions</span>
          </div>
        </div>
      </div>

      <div className="site-footer__wordmark" aria-hidden="true">
        <Image
          src="/images/wordmark-glow.png"
          alt=""
          width={1920}
          height={372}
          priority={false}
          className="hidden dark:block"
        />
        <Image
          src="/images/wordmark-glow-light.png"
          alt=""
          width={1920}
          height={372}
          priority={false}
          className="block dark:hidden"
        />
      </div>
    </footer>
  );
}
