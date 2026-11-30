import Link from "next/link";
import { Icon } from "./icons";
import { chapters } from "@/lib/reap-index";
export function LibraryCover({ count }: { count: number }) {
  return (
    <>
      <section className="reap-container cover" aria-labelledby="cover-title">
        <div className="cover-text">
          <div className="cover-eyebrow technical">
            <span className="section-tick" /> Biblioteca aberta{" "}
            <span className="eyebrow-slash">/</span>
            <span>Edição brasileira</span>
          </div>
          <h1 id="cover-title">
            Biblioteca de
            <br />
            prompts <em>REAP.</em>
          </h1>
          <p>
            Engenharia reversa com seu agente de IA. Roteiros prontos em
            português, do primeiro passo à investigação avançada.
          </p>
          <div className="cover-buttons">
            <a href="#acervo" className="action-primary">
              Explorar biblioteca <Icon name="down" size={16} />
            </a>
            <Link href="/prompts/guia" className="action-secondary">
              <Icon name="book" size={16} /> Como usar
            </Link>
          </div>
        </div>
        <figure className="blueprint">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/reap-blueprint.svg"
            alt="Ilustração técnica de um processador, seu encaixe e a placa de circuito vistos em camadas separadas."
            width="1250"
            height="703"
            fetchPriority="high"
          />
          <div className="plate-top technical">
            <span>FIG. 001</span>
            <span>REA / LAB</span>
          </div>
          <figcaption>
            <span className="plate-caption">VISTA EXPLODIDA</span>
            <span className="plate-index">PRANCHA 01—23</span>
          </figcaption>
        </figure>
      </section>
      <div
        className="reap-container archive-stats"
        aria-label="Dados da coleção REAP"
      >
        {[
          ["stack", String(count), "Prompts prontos"],
          ["layers", String(chapters.length), "Capítulos temáticos"],
          ["package", String(chapters.length + 3), "Pacotes para agentes"],
          ["globe", "PT-BR", "Idioma da coleção"],
        ].map(([icon, n, l]) => (
          <div className="archive-stat" key={l}>
            <Icon name={icon} size={24} />
            <strong>{n}</strong>
            <span>{l}</span>
          </div>
        ))}
      </div>
    </>
  );
}
