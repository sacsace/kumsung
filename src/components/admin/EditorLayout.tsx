import { useId, type ReactNode } from "react";
import styles from "@/app/admin/admin.module.css";

export function EditorSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  const heading = useId();
  return (
    <section className={styles.editorSection} aria-labelledby={heading}>
      <div className={styles.sectionIntro}>
        <h2 id={heading}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      <div className={styles.editorFields}>{children}</div>
    </section>
  );
}

export function EditorColumns({ children }: { children: ReactNode }) {
  return <div className={styles.editorColumns}>{children}</div>;
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export function Field({ label, value, onChange }: FieldProps) {
  return (
    <label className={styles.field}>
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export function TextArea({ label, value, onChange, rows = 4 }: FieldProps & { rows?: number }) {
  return (
    <label className={styles.field}>
      {label}
      <textarea rows={rows} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export function EditorNavigation<Id extends string>({
  label,
  items,
  selected,
  onSelect,
}: {
  label: string;
  items: { id: Id; label: string; count?: number }[];
  selected: Id;
  onSelect: (id: Id) => void;
}) {
  return (
    <nav aria-label={label} className={styles.editorNavigation}>
      {items.map((item) => (
        <button key={item.id} type="button" aria-pressed={selected === item.id} onClick={() => onSelect(item.id)}>
          {item.label}
          {item.count !== undefined && <span className={styles.itemCount}>{item.count}</span>}
        </button>
      ))}
    </nav>
  );
}
