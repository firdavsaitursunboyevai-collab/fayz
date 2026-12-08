import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import image from "./fayz.png";
import { useLanguage } from "../../i18n";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
 
  useEffect(() => {
    const closeMenu = () => setIsOpen(false);
    window.addEventListener("resize", closeMenu);
    return () => window.removeEventListener("resize", closeMenu);
  }, []);

  const closeMenu = () => setIsOpen(false);

  const getLinkClass = ({ isActive }) =>
    `rounded-lg px-4 py-3 transition md:px-3 md:py-2 ${
      isActive
        ? "bg-blue-50 font-semibold text-blue-600 md:bg-transparent"
        : "text-gray-800 hover:bg-blue-50 hover:text-blue-500"
    }`;

  return (
    <header className="sticky top-0 right-0 left-0 bottom-0 z-50 bg-white px-4 shadow-sm sm:px-6 lg:px-8">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between">
        <Link to="/" className="flex items-center">
          <img
            src={image}
            alt="Fayz Cafe"
            className="h-14 w-auto object-contain"
          />
        </Link>

        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-lg border border-gray-200 text-gray-800 md:hidden"
          aria-label={isOpen ? t("closeMenu") : t("openMenu")}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className={`block h-0.5 w-6 bg-current transition ${isOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-current transition ${isOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-current transition ${isOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>

        <nav
          aria-label={t("navigation")}
          className={`${isOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col border-t border-gray-100 bg-white px-4 py-4 shadow-lg md:static md:flex md:flex-row md:border-0 md:p-0 md:shadow-none`}
        >
          <NavLink to="/" onClick={closeMenu} className={getLinkClass}>
            {t("home")}
          </NavLink>
          <NavLink to="/about" onClick={closeMenu} className={getLinkClass}>
            {t("about")}
          </NavLink>
          <NavLink to="/menu" onClick={closeMenu} className={getLinkClass}>
            {t("menu")}
          </NavLink>
          <NavLink to="/desert" onClick={closeMenu} className={getLinkClass}>
            {t("desserts")}
          </NavLink>
          <div className="mt-3 flex items-center gap-1 border-t border-gray-100 pt-3 md:ml-3 md:mt-0 md:border-l md:border-t-0 md:pl-3 md:pt-0" aria-label="Language">
            {[
              ["uz", "UZ"],
              ["ru", "RU"],
              ["en", "EN"],
            ].map(([code, label]) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setLanguage(code);
                  closeMenu();
                }}
                className={`rounded-md px-2 py-1 text-sm font-semibold transition ${
                  language === code
                    ? "bg-orange-500 text-white"
                    : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                }`}
                aria-pressed={language === code}
              >
                {label}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
