import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n";

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="mt-auto bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h2 className="mb-3 text-xl font-bold text-white">Fayz Cafe</h2>
          <p className="max-w-sm leading-7">
            {t("footerText")}
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-lg text-white">{t("pages")}</h2>
          <nav className="flex flex-col gap-2">
            <Link to="/" className="hover:text-orange-400">
              {t("home")}
            </Link>
            <Link to="/menu" className="hover:text-orange-400">
              {t("menu")}
            </Link>
            <Link to="/about" className="hover:text-orange-400">
              {t("about")}
            </Link>
          </nav>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">{t("contact")}</h2>
          <p className="mb-2">{t("gazalkentLocation")}</p>
          <a
            href="tel:+998997620707"
            className="font-medium text-white hover:text-orange-400"
          >
            +998 99 762 07 07
          </a>
          <p className="mt-3 text-sm">{t("daily")}: 09:00 - 23:00</p>
        </div>
      </div>

    
    </footer>
  );
};

export default Footer;