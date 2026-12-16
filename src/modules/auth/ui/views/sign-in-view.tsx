"use client";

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
        className="flex flex-col gap-y-6 p-4 lg:p-16"
      >
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold font-poppins">funroad</h1>

          <Button
            variant={"ghost"}
            asChild
            className="border-none text-base hover:underline font-medium text-pink-400 hover:text-pink-400"
          >
            <Link prefetch href="/buyer-sign-up">
              Create buyer account
            </Link>
          </Button>
        </div>

        <h1 className="text-4xl font-medium mb-4">Welcome back!</h1>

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
          className="bg-black text-white hover:bg-pink-400 hover:text-primary"
          disabled={isPending}
        >
          {isPending ? "Logging in..." : "Login"}
        </Button>

        <p className="text-sm text-center">
          New to Funroad?&nbsp;
          <Link
            prefetch
            href="/buyer-sign-up"
            className="text-pink-400 hover:underline font-medium"
          >
            Create a buyer account
          </Link>
        </p>
        <p className="text-center text-sm text-muted-foreground">
          Want to sell instead?{" "}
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
