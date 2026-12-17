import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Glass } from "glisse";

const h = React.createElement;

function MoonIcon() {
  return h(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
    },
    h("path", {
      d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
    })
  );
}

function SunIcon() {
  return h(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
    },
    h("circle", { cx: 12, cy: 12, r: 4 }),
    h("path", { d: "M12 2v2" }),
    h("path", { d: "M12 20v2" }),
    h("path", { d: "m4.93 4.93 1.41 1.41" }),
    h("path", { d: "m17.66 17.66 1.41 1.41" }),
    h("path", { d: "M2 12h2" }),
    h("path", { d: "M20 12h2" }),
    h("path", { d: "m6.34 17.66-1.41 1.41" }),
    h("path", { d: "m19.07 4.93-1.41 1.41" })
  );
}

function ArrowLeftIcon() {
  return h(
    "svg",
    {
      className: "w-3.5 h-3.5",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
    },
    h("path", { d: "m12 19-7-7 7-7" }),
    h("path", { d: "M19 12H5" })
  );
}

function MenuLinesIcon() {
  return h(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
    },
    h("line", { x1: 4, y1: 6, x2: 20, y2: 6 }),
    h("line", { x1: 4, y1: 12, x2: 20, y2: 12 }),
    h("line", { x1: 4, y1: 18, x2: 20, y2: 18 })
  );
}

function CloseIcon() {
  return h(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
    },
    h("path", { d: "M18 6 6 18" }),
    h("path", { d: "m6 6 12 12" })
  );
}

function GlisseTopBar({ isSubpage }) {
  const [isLight, setIsLight] = useState(() =>
    document.documentElement.classList.contains("light-mode") ||
    localStorage.getItem("ph_theme") === "light"
  );
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light-mode", isLight);
    root.dataset.theme = isLight ? "light" : "dark";
    localStorage.setItem("ph_theme", isLight ? "light" : "dark");
  }, [isLight]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onDocClick = (e) => {
      const shell = document.getElementById("top-bar-root");
      if (shell && !shell.contains(e.target)) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onDocClick);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onDocClick);
    };
  }, [menuOpen]);

  const toggleTheme = () => setIsLight((prev) => !prev);
  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  // Ultra-clear Glisse liquid glass parameters (3x reduced refraction from 8.7/7.2 -> 2.9/2.4, 50% clearer blur & wash)
  // Kept within Glisse's 80,000 px^2 lens threshold so backdrop refraction + soft rim activate cleanly
  const glassStyle = {
    width: "100%",
    maxWidth: "min(calc(100vw - 1.5rem), 68rem)",
    borderRadius: "9999px",
    "--lg-glass-depth": 0.72,
    "--lg-glass-bend": 2.9,
    "--lg-glass-dispersion": 2.4,
    "--lg-glass-zoom": 1.12,
    "--lg-blur": "1px",
    "--lg-saturate": 1.1,
    "--lg-glass": isLight ? "rgb(255 255 255 / 0.05)" : "rgb(255 255 255 / 0.01)",
    "--lg-edge": isLight ? "rgb(15 23 42 / 0.05)" : "rgb(255 255 255 / 0.045)",
    "--lg-rim-shine": isLight ? 0.12 : 0.15,
  };

  const mobileLinks = isSubpage
    ? [
        { label: "Overview", href: "index.html" },
        { label: "QORV", href: "qorv.html" },
        { label: "Dmflux", href: "dmflux.html" },
        { label: "Deploy", href: "deploy.html" },
        { label: "Social Media Designs", href: "social-media-designs.html" },
        { label: "Contact", href: "index.html#contact" },
      ]
    : [
        { label: "Work", href: "#work" },
        { label: "About", href: "#about" },
        { label: "Contact", href: "#contact" },
      ];

  return h(
    React.Fragment,
    null,
    h(
      Glass,
      {
        className: "glisse-top-bar glass-top-panel",
        style: glassStyle,
      },
      h(
        "div",
        { className: "w-full flex items-center justify-between" },
        isSubpage
          ? h(
              "a",
              {
                href: "index.html",
                className:
                  "top-bar-sub-back flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors",
              },
              h(ArrowLeftIcon),
              h("span", null, "Return to Portfolio")
            )
          : h(
              "a",
              {
                href: "#",
                className: "flex items-center",
                "aria-label": "PH - Brand Designer",
              },
              h(
                "span",
                { className: "brand-logo-circle" },
                h("img", { src: "Assets/icons/favicon.png.png", alt: "PH" })
              )
            ),

        isSubpage
          ? h(
              "a",
              {
                href: "index.html",
                className: "brand-logo-circle",
                "aria-label": "PH - Brand Designer",
              },
              h("img", { src: "Assets/icons/favicon.png.png", alt: "PH" })
            )
          : h(
              "nav",
              {
                className:
                  "hidden md:flex items-center gap-8 text-xs uppercase tracking-wider text-zinc-400",
              },
              h(
                "a",
                { href: "#work", className: "hover:text-white transition-colors" },
                "Work"
              ),
              h(
                "a",
                { href: "#about", className: "hover:text-white transition-colors" },
                "About"
              ),
              h(
                "a",
                {
                  href: "#contact",
                  className: "hover:text-white transition-colors",
                },
                "Contact"
              )
            ),

        h(
          "div",
          { className: "top-bar-right-controls flex items-center gap-4" },
          h(
            "button",
            {
              id: "theme-toggle-btn",
              type: "button",
              role: "switch",
              "aria-checked": isLight ? "true" : "false",
              className: `theme-switch-btn${isLight ? " is-on" : ""}`,
              "aria-label": "Toggle Light Mode",
              title: "Toggle Light / Dark Mode",
              onClick: toggleTheme,
            },
            h(
              "span",
              {
                className: "theme-switch-icon",
                id: "theme-toggle-icon",
                "aria-hidden": true,
              },
              isLight ? h(SunIcon) : h(MoonIcon)
            ),
            h(
              "span",
              { className: "theme-switch-track", "aria-hidden": true },
              h("span", { className: "theme-switch-thumb" })
            )
          ),
          h(
            "a",
            {
              href: isSubpage ? "index.html#contact" : "#contact",
              className: "top-bar-contact-desktop glass-btn text-xs py-1.5 px-4",
            },
            "Contact"
          ),
          h(
            "button",
            {
              id: "mobile-menu-btn",
              type: "button",
              className: "top-bar-menu-btn",
              "aria-label": menuOpen ? "Close menu" : "Open menu",
              "aria-expanded": menuOpen ? "true" : "false",
              "aria-controls": "mobile-nav-menu",
              onClick: toggleMenu,
            },
            menuOpen ? h(CloseIcon) : h(MenuLinesIcon)
          )
        )
      )
    ),
    menuOpen
      ? h(
          "div",
          {
            id: "mobile-nav-menu",
            className: "mobile-nav-dropdown",
            role: "navigation",
            "aria-label": "Mobile Navigation",
          },
          mobileLinks.map((item) =>
            h(
              "a",
              {
                key: item.href + item.label,
                href: item.href,
                className: "mobile-nav-link",
                onClick: closeMenu,
              },
              item.label
            )
          )
        )
      : null
  );
}

const mount = document.getElementById("top-bar-root");
if (mount) {
  const isSubpage = mount.dataset.page === "subpage";
  createRoot(mount).render(h(GlisseTopBar, { isSubpage }));
}
