"use client";

import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useTRPC } from "@/trpc/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { loginSchema } from "../../schemas";

export function SignInView() {
  const router = useRouter();

  const trpc = useTRPC();
  const { mutate: login, isPending } = useMutation(
    trpc.auth.login.mutationOptions()
  );

  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof loginSchema>>({
    mode: "all",
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: z.infer<typeof loginSchema>) => {
    login(data, {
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
            Account access
          </p>
          <h1 className="font-poppins text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#171812] sm:text-5xl">
            Welcome back
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#6f7168]">
            Sign in to manage a storefront or access your library.
          </p>
        </div>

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

        {/* Forgot password */}
        <div className="flex items-center justify-end">
          <Link
            href="#"
            className="text-sm text-center text-pink-400 hover:underline font-medium"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          variant={"elevated"}
          size={"lg"}
          className="h-12 rounded-full bg-[#171812] text-white hover:bg-[#34362d] transition-colors flex items-center gap-2"
          disabled={isPending}
        >
          {isPending ? (
            <span>
              <Loader2 className="size-4 animate-spin" />
              Signing in...
            </span>
          ) : (
            <span>Sign in</span>
          )}
        </Button>

        <p className="text-sm text-center">
          New to TenantFlow?&nbsp;
          <Link
            prefetch
            href="/buyer-sign-up"
            className="font-medium text-[#171812] underline underline-offset-4"
          >
            Create a buyer account
          </Link>
        </p>
        <p className="text-center text-sm text-muted-foreground">
          Want to sell instead?{" "}
          <Link
            prefetch
            href="/sign-up"
            className="font-medium text-[#171812] underline underline-offset-4"
          >
            Open a store
          </Link>
        </p>
      </form>
    </Form>
  );
}
