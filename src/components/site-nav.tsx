"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Icon, BrandMark } from "./icons";
const primary = [
  ["/prompts", "Biblioteca"],
  ["/repositorios", "Repositórios"],
  ["/construcoes", "Construções"],
] as const;
const resources = [
  ["/novidades", "Novidades (releases)", "spark"],
  ["/duvidas", "Tirar dúvidas (IA)", "compass"],
  ["/ferramentas", "Comparar ferramentas", "layers"],
  ["/comecar", "Guia para iniciantes", "compass"],
  ["/prompts/guia", "Guia da coleção REAP", "book"],
  ["/prompts/guia#pacotes", "Pacotes para agentes", "package"],
  ["/categorias", "Casos de uso", "grid"],
  ["/glossario", "Glossário", "file"],
  ["/visao-geral", "Visão geral", "layers"],
  ["/enviar", "Enviar uma construção", "upRight"],
  ["/sobre", "Sobre o projeto", "info"],
] as const;
export function SiteNav() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<"resources" | "mobile" | null>(null);
  const ref = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setMenu(null);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu) {
        setMenu(null);
        (menu === "mobile" ? mobileTrigger : trigger).current?.focus();
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", key);
    };
  }, [menu]);
  const active = (url: string) =>
    pathname === url ||
    pathname.startsWith(url + "/") ||
    (url === "/prompts" && pathname === "/");
  const done = () => setMenu(null);
  return (
    <header className="reap-nav" ref={ref}>
      <div className="reap-container nav-inner">
        <Link
          className="brand-lockup"
          href="/"
          aria-label="REA Brasil LB — início"
          onClick={done}
        >
          <span className="brand-symbol">
            <BrandMark />
          </span>
          <b>REA Brasil</b>
          <span className="brand-edition">LB</span>
        </Link>
        <nav className="nav-primary" aria-label="Navegação principal">
          {primary.map(([url, label]) => (
            <Link
              key={url}
              href={url}
              onClick={done}
              className={active(url) ? "nav-active" : ""}
              aria-current={active(url) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
          <div className="nav-group">
            <button
              ref={trigger}
              onClick={() => setMenu(menu === "resources" ? null : "resources")}
              aria-expanded={menu === "resources"}
              aria-controls="nav-recursos"
            >
              Recursos <Icon name="chevron" size={14} />
            </button>
            {menu === "resources" && (
              <div className="resource-drop" id="nav-recursos">
                <span className="technical">Navegar pelo REA</span>
                {resources.map(([url, label, icon]) => (
                  <Link href={url} key={url} onClick={done}>
                    <Icon name={icon} size={16} />
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>
        <div className="nav-actions">
          <span className="nav-language">
            <Icon name="globe" size={14} />
            PT-BR
          </span>
          <Link className="generator-link" href="/gerador" onClick={done}>
            <Icon name="spark" size={16} />
            <span>Gerador de prompts</span>
            <Icon name="upRight" size={14} />
          </Link>
          <button
            ref={mobileTrigger}
            className="mobile-toggle"
            aria-label={menu === "mobile" ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menu === "mobile"}
            onClick={() => setMenu(menu === "mobile" ? null : "mobile")}
          >
            <Icon name={menu === "mobile" ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {menu === "mobile" && (
        <nav className="mobile-drop" aria-label="Navegação móvel">
          {[...primary, ...resources, ["/gerador", "Gerador de prompts"]].map(
            ([url, label]) => (
              <Link key={url} href={url} onClick={done}>
                {label}
                <Icon name="arrow" size={15} />
              </Link>
            ),
          )}
        </nav>
      )}
    </header>
  );
}
