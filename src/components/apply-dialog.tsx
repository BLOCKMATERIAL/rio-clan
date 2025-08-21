"use client";

import * as React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";

const schema = z.object({
  name: z.string().min(2, "Мінімум 2 символи"),
  age: z.string().min(1, "Вкажіть вік"),
  rustHours: z.string().min(1, "Вкажіть кількість годин у Rust"),
  weeklyHours: z.string().min(1, "Вкажіть годин на тиждень"),
  roleWish: z.string().min(3, "Опишіть бажану роль у клані"),
  acceptRules: z.boolean().refine((v) => v, "Потрібно погодитися з правилами"),
});

type FormValues = z.infer<typeof schema>;

export function ApplyDialog() {
  const [open, setOpen] = React.useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      age: "",
      rustHours: "",
      weeklyHours: "",
      roleWish: "",
      acceptRules: false,
    },
  });

  const onSubmit = async (values: FormValues) => {
    // Перетворюємо рядки у числа
    const payload = {
      name: values.name.trim(),
      age: Number(values.age),
      rustHours: Number(values.rustHours),
      weeklyHours: Number(values.weeklyHours),
      roleWish: values.roleWish.trim(),
      acceptRules: values.acceptRules,
    };


    console.log("Заявка:", payload);

    toast("Заявку відправлено ✅", {
      description: "Ми зв’яжемося з вами у Discord/Steam.",
    });

    setOpen(false);
    form.reset();
  };

  const onInvalid = () => {
    toast.error("Перевірте форму", {
      description: "Заповніть обов’язкові поля та виправте помилки.",
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          id="apply"
          variant="default"
          className="bg-white text-black hover:bg-white/90"
        >
          Подати заявку
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Заявка на вступ у RIO</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit, onInvalid)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ім’я</FormLabel>
                  <FormControl>
                    <Input placeholder="Ваше ім’я/нік" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Вік</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        inputMode="numeric"
                        min={14}
                        placeholder="18"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="rustHours"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Годин у Rust</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        placeholder="500"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="weeklyHours"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Годин на тиждень</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        inputMode="numeric"
                        min={1}
                        placeholder="10"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="roleWish"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Яку роль хотіли б відігравати?</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Опишіть бажану роль у клані, напр.: саппорт, розвідка, PvP, логістика тощо"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="acceptRules"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start gap-3 space-y-0 rounded-md border border-white/10 p-4">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={(v) => field.onChange(Boolean(v))}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Я погоджуюся з правилами клану RIO</FormLabel>
                    <p className="text-xs text-zinc-400">
                      Порушення правил може призвести до відмови у вступі.
                    </p>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2">
              <Button type="submit" className="bg-white text-black hover:bg-white/90">
                Відправити
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
