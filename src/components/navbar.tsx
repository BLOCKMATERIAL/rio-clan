"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ApplyDialog } from "@/components/apply-dialog";
import { Button } from "@/components/ui/button";

function useAuth() {
  const [user] = useState<{ id: string; name: string } | null>(null);
  return { user };
}

const NAV_LINKS = [
  { href: "/#about", label: "Про клан" },
  { href: "/#requirements", label: "Вимоги" },
  { href: "/#gallery", label: "Галерея" },
  { href: "/#videos", label: "Відео" },
  { href: "/clan", label: "Склад" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  const handleApplyClick = () => {
    if (!user) {
      router.push("/sign-in");
    }
  };

  return (
    <header className={cn("w-full border-b border-white/10 sticky top-0 z-50 bg-black/60 backdrop-blur-md")}>
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2">
          <Image src="/logo.webp" alt="RIO Logo" width={44} height={44} />
        </Link>

        <nav className="flex items-center gap-6 text-sm text-zinc-300">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn("hover:text-white transition-colors", active && "text-white font-medium")}
              >
                {link.label}
              </Link>
            );
          })}

          {user ? (
            <Button onClick={handleApplyClick} className="bg-white/10 hover:bg-white/20 text-white">
              Вступити
            </Button>
          ) : (
            <ApplyDialog />
          )}
        </nav>
      </div>
    </header>
  );
}
