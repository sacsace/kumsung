import styles from "./PublicSite.module.css";

export function PageIntro({ eyebrow, title, lead, before }: {
  eyebrow?: string;
  title: string;
  lead?: string;
  before?: React.ReactNode;
}) {
  return (
    <header className={styles.intro}>
      {before && <div className={styles.introBefore}>{before}</div>}
      {eyebrow && eyebrow.trim().toLowerCase() !== title.trim().toLowerCase() && <p className={styles.kicker}>{eyebrow}</p>}
      <div className={styles.introContent}>
        <h1>{title}</h1>
        {lead && <p className={styles.introLead}>{lead}</p>}
      </div>
    </header>
  );
}
