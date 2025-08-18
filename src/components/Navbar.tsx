"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import { useActiveStore } from "@/store/useActiveStore";
import { Disclosure } from "@headlessui/react";
import { Menu, X } from "lucide-react";
import { ScrollProgress } from "./ScrollProgress";

export const Navbar = () => {
  const activeSection = useActiveStore((state) => state.activeSection);
  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Berita", href: "#berita" },
    { name: "Analisis", href: "#analisis" },
    { name: "Opini", href: "#opini" },
    { name: "Tentang", href: "#tentang" },
  ];

  const sectionIds = navItems.map((item) => item.href.replace("#", ""));
  useActiveSection(sectionIds);

  return (
    <Disclosure
      as="header"
      className="fixed w-screen top-0 z-50 bg-custom-ai-surface/80 backdrop-blur-lg border-b border-custom-ai-accent/20"
    >
      {({ open }) => (
        <>
          {/* Scroll Progress */}
          <ScrollProgress />

          <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
            {/* Logo / Brand */}
            <div className="flex items-center gap-2">
              <span className="text-3xl font-display bg-gradient-to-r from-custom-ai-accent to-custom-ai-accent-alt bg-clip-text text-transparent tracking-wider">
                AI News Portal
              </span>
            </div>

            {/* Navigation (desktop) */}
            <nav className="hidden md:flex gap-8 font-sans">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`${
                      isActive
                        ? "text-custom-ai-accent"
                        : "text-custom-ai-text-muted"
                    } relative transition-colors hover:text-custom-ai-accent group`}
                  >
                    {item.name}
                    <span
                      className={`${
                        isActive ? "w-full" : "w-0"
                      } absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-custom-ai-accent to-custom-ai-accent-alt transition-all duration-300 group-hover:w-full`}
                    ></span>
                  </a>
                );
              })}
            </nav>

            {/* Mobile menu button */}
            <Disclosure.Button className="md:hidden text-custom-ai-text hover:text-custom-ai-accent focus:outline-none">
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Disclosure.Button>
          </div>

          {/* Subtitle */}
          <p className="text-center text-sm text-custom-ai-text-muted font-sans pb-3">
            Berita terkini seputar{" "}
            <span className="text-custom-ai-warning">
              Artificial Intelligence
            </span>
          </p>

          {/* Mobile Navigation Panel */}
          <Disclosure.Panel className="md:hidden border-t border-custom-ai-accent/20 bg-custom-ai-surface/95 backdrop-blur-md">
            <div className="px-6 py-4 flex flex-col gap-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`${
                      isActive
                        ? "text-custom-ai-accent"
                        : "text-custom-ai-text-muted"
                    } relative hover:text-custom-ai-accent transition-colors font-sans group`}
                  >
                    {item.name}

                    <span
                      className={`${
                        isActive ? "w-full" : "w-0"
                      } absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-custom-ai-accent to-custom-ai-accent-alt transition-all duration-300 group-hover:w-full`}
                    ></span>
                  </a>
                );
              })}
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
};
