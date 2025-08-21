"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

type Member = {
  name: string;
  role: string;
  avatar?: string;
};

const CLAN_MEMBERS: Member[] = [
  { name: "Shadow", role: "Лідер" },
  { name: "Hunter", role: "Офіцер" },
  { name: "Ghost", role: "Боєць" },
  { name: "Viper", role: "Боєць" },
];

export default function ClanPage() {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="mb-6 inline-flex items-center gap-2 text-zinc-300 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Назад
      </Button>

      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Склад клану RIO</h1>
        <p className="mt-2 text-zinc-300">Наша команда, яка робить RIO сильним.</p>
      </header>

      <Separator className="bg-white/10 mb-8" />

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {CLAN_MEMBERS.map((member, idx) => (
          <Card
            key={idx}
            className="flex flex-col items-center p-6 bg-white/5 border border-white/10 text-center"
          >
            <Avatar className="h-20 w-20 mb-4">
              <AvatarImage src={member.avatar} alt={member.name} />
              <AvatarFallback>{member.name[0]}</AvatarFallback>
            </Avatar>
            <h2 className="text-lg font-semibold">{member.name}</h2>
            <p className="text-sm text-zinc-400">{member.role}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
