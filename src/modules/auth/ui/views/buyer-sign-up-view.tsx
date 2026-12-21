"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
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
import { buyerRegisterSchema } from "../../schemas";

export function BuyerSignUpView() {
  const router = useRouter();
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const { mutate: register, isPending } = useMutation(
    trpc.auth.registerBuyer.mutationOptions()
  );

  const form = useForm<z.infer<typeof buyerRegisterSchema>>({
    mode: "all",
    resolver: zodResolver(buyerRegisterSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: z.infer<typeof buyerRegisterSchema>) => {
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
        className="flex flex-col gap-y-6 p-4 lg:p-16"
      >
        <div className="mb-4 flex items-center justify-between">
          <h1 className="font-poppins text-2xl font-semibold">TenantFlow</h1>
          <Button variant="ghost" asChild>
            <Link prefetch href="/sign-in">
              Sign in
            </Link>
          </Button>
        </div>

        <div>
          <h1 className="font-poppins text-4xl font-semibold tracking-tight">
            Create a buyer account
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Browse and add products to your cart without an account. Sign in to
            check out and keep your purchases in your library.
          </p>
        </div>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">Email</FormLabel>
              <FormControl>
                <Input type="email" autoComplete="email" {...field} />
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
                <Input
                  type="password"
                  autoComplete="new-password"
                  {...field}
                />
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
              <FormLabel className="text-base">Confirm password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  autoComplete="new-password"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          variant="elevated"
          size="lg"
          className="bg-black text-white hover:bg-pink-400 hover:text-primary"
          disabled={isPending}
        >
          {isPending ? "Creating account..." : "Create buyer account"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Want to sell?{" "}
          <Link
            prefetch
            href="/sign-up"
            className="font-medium text-pink-400 hover:underline"
          >
            Open a store
          </Link>
        </p>
      </form>
    </Form>
  );
}
