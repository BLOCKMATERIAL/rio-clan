"use client";

import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function SignInPage() {
  const router = useRouter();

  const signInSteam = async () => {
    toast("Вхід через Steam", { description: "Мок-авторизація успішна ✅" });
    router.push("/apply");
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-16">
      <Card className="relative bg-white/5 border border-white/10 p-6 space-y-6 max-w-md w-full">
        <Button
          onClick={() => router.back()}
          variant="ghost"
          size="icon"
          className="absolute top-4 left-4 text-zinc-300 hover:text-white hover:bg-transparent"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>

        <div className="pt-4">
          <Image
            src="/logo.webp"
            alt="RIO Logo"
            width={80}
            height={80}
            className="mx-auto mb-4"
          />
          <h1 className="text-2xl font-semibold text-center">Увійти</h1>
          <p className="mt-2 text-sm text-zinc-300 text-center">
            Оберіть спосіб авторизації. Наразі доступний Steam.
          </p>
        </div>

        <Separator className="bg-white/10 mb-4" />

        <div className="space-y-3">
          <Button
            onClick={signInSteam}
            className="w-full justify-center bg-[#171a21] hover:bg-[#1b2838] text-white border border-white/10"
          >
            <Image
              src="/icons/steam.png"
              alt="Steam"
              width={20}
              height={20}
              className="mr-2"
            />
            Увійти через Steam
          </Button>
        </div>

        <Separator className="bg-white/10" />

        <p className="text-xs text-zinc-400 text-center">
          Продовжуючи, ви погоджуєтесь з правилами клану RIO та політикою
          конфіденційності.
        </p>
      </Card>
    </div>
  );
}
