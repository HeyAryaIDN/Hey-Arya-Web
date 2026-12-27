import { Icon } from '../components/Icons';
import { KingMark } from '../components/Ornaments';
import { Suit } from '../components/Suit';
import { contact } from '../data/contact';
import { site } from '../data/site';
import { useSound } from '../sound/SoundProvider';
import { scrollToSection, scrollToTop } from '../utils/scroll';

/**
 * Footer: brand identity + tagline, navigation shortcuts, social channels,
 * dynamic copyright, Back to Top and a restrained King + suit motif.
 */
export function Footer() {
  const { playClick } = useSound();
  const year = new Date().getFullYear();

  const handleNav = (event, id) => {
    event.preventDefault();
    playClick();
    scrollToSection(id);
  };

  const handleTop = () => {
    playClick();
    scrollToTop();
  };

  return (
    <footer
      className="site-footer"
      data-cinema="footer"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>

      <div className="site-footer__watermark" aria-hidden="true">
        <KingMark />
      </div>

      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a
              href="#home"
              className="site-footer__logo"
              onClick={(event) => handleNav(event, 'home')}
            >
              <KingMark className="site-footer__logo-mark" />
              <span className="site-footer__logo-text">
                <strong>Hey Arya</strong>
                <small>Videographer &amp; Cybersecurity Enthusiast</small>
              </span>
            </a>

            <p className="site-footer__tagline">{site.tagline}</p>

            <div className="site-footer__suits" aria-hidden="true">
              {site.nav.map((item) => (
                <span className="site-footer__suit" key={item.id}>
                  <Suit name={item.suit} />
                </span>
              ))}
            </div>
          </div>

          <nav className="site-footer__col" aria-label="Footer navigation">
            <p className="site-footer__heading">Explore</p>
            <ul className="site-footer__links">
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="site-footer__link"
                    onClick={(event) => handleNav(event, item.id)}
                  >
                    <Suit name={item.suit} className="site-footer__link-suit" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <p className="site-footer__heading">Connect</p>
            <ul className="site-footer__links site-footer__links--social">
              {contact.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    className="site-footer__link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    onClick={playClick}
                  >
                    <Icon name={social.icon} size={14} />
                    {social.label}
                    <Icon
                      name="arrowUpRight"
                      size={12}
                      className="site-footer__link-ext"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copy">
            &copy; {year} Hey Arya. All rights reserved.
          </p>

          <p className="site-footer__credit" aria-hidden="true">
            <Suit name="spade" /> Videography
            <span className="site-footer__credit-sep" />
            <Suit name="heart" /> Cyber Security
          </p>

          <button type="button" className="site-footer__top-btn" onClick={handleTop}>
            Back to Top
            <Icon name="arrowUp" size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
