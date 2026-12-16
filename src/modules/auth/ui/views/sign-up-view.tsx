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
        className="flex flex-col gap-y-6 p-4 lg:p-16"
      >
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold font-poppins">funroad</h1>

          <Button
            variant={"ghost"}
            asChild
            className="border-none text-base hover:underline font-medium text-pink-400 hover:text-pink-400"
          >
            <Link prefetch href="/sign-in">
              Sign In
            </Link>
          </Button>
        </div>

        <h1 className="text-4xl font-medium mb-4">
          Join over 100,000+ creators and start selling your products
        </h1>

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
          className="bg-black text-white hover:bg-pink-400 hover:text-primary"
          disabled={isPending}
        >
          {isPending ? "Creating account..." : "Create account"}
        </Button>

        <p className="text-sm text-center">
          Already have an account?&nbsp;
          <Link
            prefetch
            href="/sign-in"
            className="text-pink-400 hover:underline font-medium"
          >
            Sign In
          </Link>
        </p>
        <p className="text-center text-sm text-muted-foreground">
          Shopping instead?{" "}
          <Link
            prefetch
            href="/buyer-sign-up"
            className="font-medium text-pink-400 hover:underline"
          >
            Create a buyer account
          </Link>
        </p>
      </form>
    </Form>
  );
}
