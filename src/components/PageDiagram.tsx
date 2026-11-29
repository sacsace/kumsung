import styles from "./PublicSite.module.css";

export type DiagramKind = "plan" | "elevation" | "location";

export function PageDiagram({ kind }: { kind: DiagramKind }) {
  return (
    <svg viewBox="0 0 560 330" className={styles.diagram} aria-hidden="true" data-diagram={kind}>
      {kind === "plan" && (
        <>
          <path className={styles.diagramGuide} d="M70 64H490M70 266H490M92 42V288M468 42V288 M70 58v12m420-12v12M86 42h12m-12 246h12m364-246h12m-12 246h12"/>
          <path className={styles.diagramFill} d="M92 85H468V245H92Z"/>
          <path d="M198 85v61m0 37v62m126-160v44m0 38v78M92 183h106m126-54h144M405 129v116M324 193h81"/>
          <path className={styles.diagramGuide} d="M198 146a37 37 0 0 1 37 37h-37m126-54a38 38 0 0 1 38 38h-38"/>
          <path className={styles.diagramAccent} d="M117 222h26v-61h130v-12h101m-11-8 11 8-11 8"/>
          <path d="M116 104h56v25h-56zM229 106h58v30h-58zM344 209h34v20h-34z"/>
        </>
      )}
      {kind === "elevation" && (
        <>
          <path className={styles.diagramGuide} d="M55 82H505M55 141H505M55 198H505M55 251H505M83 55V274M477 55V274M53 265H507"/>
          <path className={styles.diagramFill} d="M85 140H185V81H375V119H476V250H85Z"/>
          <path d="M85 166h100m0-85v169m190-131v131m0-105h101M185 111h190M185 204h190M85 250h391"/>
          <path d="M113 171v79m38-79v79m243-99v99m29-99v99m28-99v99M216 112v92m32-92v92m32-92v92m32-92v92m32-92v92"/>
          <path className={styles.diagramAccent} d="M238 250v-30h84v30M75 257h410"/>
        </>
      )}
      {kind === "location" && (
        <>
          <path className={styles.diagramFill} d="m110 89 109-36 62 47-62 47-109-27Zm208 45 84-61 73 26v60l-101 24Zm-92 58 62-48 82 59-33 67-103-24ZM73 182l85-28 47 30 10 61-105 21-37-36Z"/>
          <path className={styles.diagramGuide} d="m56 148 107-16 58 30 82-64 100-52 85 28m-437 171 56 44 124-29 109 38 55-89 99-27M132 80v49m33-63v70m-50 33v90m37-102v96m106-82v83m146-175v96m33-91v82"/>
          <path className={styles.diagramAccent} d="M113 281l110-33-12-72 73-55"/>
          <path className={styles.diagramPin} d="M309 90a24 24 0 0 0-24-24 24 24 0 0 0-24 24c0 17 24 41 24 41s24-24 24-41Z"/>
          <circle cx="285" cy="90" r="7" fill="white"/>
        </>
      )}
    </svg>
  );
}
