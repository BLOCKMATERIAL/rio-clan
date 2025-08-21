"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LogIn } from "lucide-react";

type Props = {
  className?: string;
  onSigned?: () => void; // callback после "логина" (пока мок)
};

export function SteamLoginButton({ className, onSigned }: Props) {
  const handleClick = () => {
    // Здесь позже подставим реальный route, например /api/auth/steam
    // Сейчас — просто мок с колбэком.
    onSigned?.();
  };

  return (
    <Button
      onClick={handleClick}
      className={cn(
        "bg-[#171a21] hover:bg-[#1b2838] text-white border border-white/10",
        className
      )}
    >
      <LogIn className="mr-2 size-4" />
      Войти через Steam
    </Button>
  );
}
