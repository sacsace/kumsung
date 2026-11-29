import Image from "next/image";
import { PageDiagram, type DiagramKind } from "./PageDiagram";
import styles from "./PublicSite.module.css";

export function PageIntro({ eyebrow, title, lead, before, diagram }: {
  eyebrow?: string;
  title: string;
  lead?: string;
  before?: React.ReactNode;
  diagram?: DiagramKind;
}) {
  return (
    <header className={styles.intro}>
      <div className={styles.introCopy}>
        {before && <div className={styles.introBefore}>{before}</div>}
        {eyebrow && eyebrow.trim().toLowerCase() !== title.trim().toLowerCase() && <p className={styles.kicker}>{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className={styles.introLead}>{lead}</p>}
      </div>
      <div className={styles.introArt} aria-hidden="true">
        {diagram ? <PageDiagram kind={diagram} /> : (
          <Image src="/images/kumsung-city-study.webp" alt="" fill sizes="(min-width: 768px) 42vw, 100vw" />
        )}
      </div>
    </header>
  );
}
