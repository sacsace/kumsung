import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";

export function ClientList({ limit, showEmpty = false }: { limit?: number; showEmpty?: boolean }) {
  const { content, t } = useLanguage();
  const clients = (content.clients?.items || [])
    .filter(({ name }) => name.trim())
    .slice(0, limit);

  if (!clients.length) {
    return showEmpty ? <p className="mt-4 text-[var(--muted)]">{t.clientsEmpty}</p> : null;
  }

  return (
    <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
      {clients.map((client) => (
        <li key={client.id} className="flex min-h-24 flex-col items-center justify-center gap-3 border border-[var(--line)] bg-white p-4 text-center text-sm">
          {client.logo && (
            <div className="relative h-12 w-full">
              <Image src={client.logo} alt="" fill sizes="220px" className="object-contain" />
            </div>
          )}
          {client.name}
        </li>
      ))}
    </ul>
  );
}
