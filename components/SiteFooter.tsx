import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Image
            src="/images/athalla-farm-badge.png"
            alt="Logo Athalla Farm, Premium Melon Inthanon"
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
  );
}
