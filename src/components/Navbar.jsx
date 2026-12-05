"use client";

import { Phone, Mail, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import CallbackModal from "./CallBackModel";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [specialModalOpen, setSpecialModalOpen] = useState(false);

  const t = useTranslations("HomePage");

  const router = useRouter();
  const localeNav = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    let ticking = false;
    let frameId = null;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;
      frameId = window.requestAnimationFrame(() => {
        setIsScrolled((current) => {
          const next = current ? window.scrollY > 8 : window.scrollY > 40;
          return current === next ? current : next;
        });
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    const callbackParam = searchParams.get("callback");
    const specialCallbackParam = searchParams.get("callbackSpecial");

    if (callbackParam === "true") {
      setModalOpen(true);
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.delete("callback");
      const newUrl = `${pathname}?${newParams.toString()}`;
      router.replace(newUrl, { scroll: false });
    }

    if (specialCallbackParam === "true") {
      setSpecialModalOpen(true);
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.delete("callbackSpecial");
      const newUrl = `${pathname}?${newParams.toString()}`;
      router.replace(newUrl, { scroll: false });
    }
  }, [searchParams]);

  const changeLocale = (locale) => {
    const pathSegments = pathname.split("/").filter(Boolean);
    pathSegments[0] = locale;
    const newPath = `/${pathSegments.join("/")}`;
    const queryString = searchParams.toString();
    const fullPath = queryString ? `${newPath}?${queryString}` : newPath;
    router.replace(fullPath);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#0e1e3a] text-white transition-shadow duration-300 ${
        isScrolled ? "shadow-md" : "shadow-none"
      }`}
    >
      <div
        className={`grid overflow-hidden border-b transition-[grid-template-rows,opacity,border-color] duration-300 ease-out will-change-[grid-template-rows,opacity] ${
          isScrolled
            ? "grid-rows-[0fr] border-transparent opacity-0"
            : "grid-rows-[1fr] border-gray-700 opacity-100"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="container mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between text-sm">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-2 sm:mb-0">
              <Link href="tel:+905072547878" className="flex items-center gap-1 hover:text-[#1e7bff]">
                <Phone className="h-4 w-4" />
                <span>+90 (507)-254-78-78</span>
              </Link>
              <Link href="mailto:farzzgroup@gmail.com" className="flex items-center gap-1 hover:text-[#1e7bff]">
                <Mail className="h-4 w-4" />
                <span>farzzgroup@gmail.com</span>
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button onClick={() => changeLocale("ru")} className="hover:text-[#1e7bff] text-sm">RU</button>
                <button onClick={() => changeLocale("uz")} className="hover:text-[#1e7bff] text-sm">UZ</button>
              </div>
              <Link
                href={`/${localeNav}?callback=true`}
                className="bg-[#1e7bff] text-white px-4 py-1.5 rounded-md hover:bg-[#1a6de0] text-sm"
              >
                {t("callback")}
              </Link>
              {/* <Link
              href={`/${localeNav}?callbackSpecial=true`}
              className="bg-green-600 text-white px-4 py-1.5 rounded-md hover:bg-green-700 text-sm"
            >
              {t("callback")} Special
            </Link> */}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logopng.png" alt="Logo" width={40} height={40} loading="eager" className="sm:w-14 sm:h-14 object-fill" />
          <div className="flex flex-col">
            <span className="font-bold text-base sm:text-lg uppercase">FARZZ GROUP</span>
            <span className="text-xs">Real Estate in Turkey</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-4">
          <Link href={`/${localeNav}/about`} className="hover:text-[#1e7bff] text-sm">{t("about")}</Link>
          <Link href={`/${localeNav}`} className="hover:text-[#1e7bff] text-sm">{t("home")}</Link>
          <Link href={`/${localeNav}/apartments`} className="flex items-center bg-blue-900 rounded-3xl p-2 gap-1 hover:text-[#1e7bff] text-sm">
            <span>{t("all_apartments")}</span>
          </Link>
        </nav>

        <button className="lg:hidden p-2" onClick={toggleMobileMenu} aria-label="Open menu">
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <nav className="lg:hidden bg-[#0e1e3a] px-4 py-4 border-t border-gray-700">
          <div className="flex flex-col gap-4">
            <Link href={`/${localeNav}/about`} className="hover:text-[#1e7bff] text-sm">{t("about")}</Link>
            <Link href={`/${localeNav}`} className="hover:text-[#1e7bff] text-sm">{t("home")}</Link>
            <Link href={`/${localeNav}/apartments`} className="hover:text-[#1e7bff] text-sm">{t("all_apartments")}</Link>
          </div>
        </nav>
      )}

      <CallbackModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      <CallbackModal isOpen={specialModalOpen} onClose={() => setSpecialModalOpen(false)} limitedCountries={true} />
    </header>
  );
}
