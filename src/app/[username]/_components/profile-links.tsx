"use client";

import { platformConfig } from "@/lib/platforms";
import { trackClick } from "@/actions/links";
import type { Platform } from "@/lib/validations/link";

type Link = {
  id: string;
  title: string;
  url: string;
  platform: string;
};

export default function ProfileLinks({ links }: { links: Link[] }) {
  if (links.length === 0) {
    return (
      <p className="text-center text-sm text-gray-400">No links yet.</p>
    );
  }

  async function handleClick(id: string, url: string) {
    await trackClick(id);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <ul className="flex flex-col gap-3">
      {links.map((link) => {
        const config = platformConfig[link.platform as Platform];
        return (
          <li key={link.id}>
            <button
              onClick={() => handleClick(link.id, link.url)}
              className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-medium hover:bg-gray-50 hover:border-gray-300 hover:scale-[1.02] transition-all"
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: config?.color ?? "#888" }}
              />
              {link.title}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
