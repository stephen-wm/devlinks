"use client";

import { platformConfig } from "@/lib/platforms";
import { deleteLink } from "@/actions/links";
import type { Platform } from "@/lib/validations/link";
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

type Link = {
  id: string;
  title: string;
  url: string;
  platform: string;
  clicks: number;
};

export default function LinksList({ links }: { links: Link[] }) {
  if (links.length === 0) {
    return (
      <p className="text-sm text-gray-400 text-center py-6">
        No links yet — add your first one above.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {links.map((link) => {
        const config = platformConfig[link.platform as Platform];
        return (
          <li
            key={link.id}
            className="flex items-center justify-between bg-white border border-gray-200 rounded-xl px-4 py-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: config?.color ?? "#888" }}
              />
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{link.title}</p>
                <p className="text-xs text-gray-400 truncate">{link.url}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0 ml-4">
              <span className="text-sm text-gray-400">{link.clicks} clicks</span>
              <Button
                onClick={async () => await deleteLink(link.id)}
								variant="destructive"
								className="cursor-pointer"
								size="icon"
              >
								<Trash2 className="size-4" />
                {/* <span>Delete</span> */}
              </Button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
