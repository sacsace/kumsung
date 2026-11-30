import type { GalleryItem } from "@/lib/types";

export type GalleryViewMode = "card" | "list";

export function GallerySection({
  items,
  viewMode,
}: {
  items: GalleryItem[];
  viewMode: GalleryViewMode;
}) {
  return (
    <section className="section">
      <div className="container">
        <ul className={viewMode === "list" ? "divide-y divide-[var(--line)]" : "grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3"}>
          {items.map((item) => (
            <li key={item.id} className={viewMode === "list" ? "py-4" : "border-t border-[var(--line)] py-4"}>
              <h2 className="text-lg font-semibold">{item.title}</h2>
              {item.caption && <p className="mt-2 text-[var(--muted)]">{item.caption}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
