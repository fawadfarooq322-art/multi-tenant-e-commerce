"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { registerSchema } from "../../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function SignUpView() {
  const router = useRouter();

  const trpc = useTRPC();
  const { mutate: register, isPending } = useMutation(
    trpc.auth.register.mutationOptions()
  );

  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof registerSchema>>({
    mode: "all",
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      username: "",
      confirmPassword: "",
    },
  });

  const username = form.watch("username");
  const usernameErrors = form.formState.errors.username;

  const showPreview = username && !usernameErrors;

  const onSubmit = (data: z.infer<typeof registerSchema>) => {
    register(data, {
      onSuccess: async () => {
        await queryClient.invalidateQueries(trpc.auth.session.queryFilter());
        router.push("/");
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-y-5"
      >
        <div className="mb-2">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#68705c]">
            Seller application
          </p>
          <h1 className="font-poppins text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#171812] sm:text-5xl">
            Open your digital storefront
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#6f7168]">
            Create your seller account and choose a store name. Stripe setup
            comes next.
          </p>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-[#e1e2da] bg-white px-4 py-3 text-sm">
          <span className="text-[#74766d]">Already selling?</span>
          <Link prefetch href="/sign-in" className="font-semibold text-[#171812] underline underline-offset-4">
            Sign in
          </Link>
        </div>

        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">Username</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>

              <FormDescription className={cn("hidden", showPreview && "block")}>
                Your store will be available at&nbsp;
                {/* TODO: Use proper method to generate preview url */}
                <strong>{username}</strong>.shop.com
              </FormDescription>

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">Email</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">Password</FormLabel>
              <FormControl>
                <Input {...field} type="password" />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">Confirm Password</FormLabel>
              <FormControl>
                <Input {...field} type="password" />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          variant={"elevated"}
          size={"lg"}
          className="h-12 rounded-full bg-[#171812] text-white hover:bg-[#34362d]"
          disabled={isPending}
        >
          {isPending ? "Creating storefront..." : "Create seller account"}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Shopping instead?{" "}
          <Link
            prefetch
            href="/buyer-sign-up"
            className="font-medium text-[#171812] underline underline-offset-4"
          >
            Create a buyer account
          </Link>
        </p>
      </form>
    </Form>
  );
}
