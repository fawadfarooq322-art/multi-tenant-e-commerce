import { Review } from "@/payload-types";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { reviewSchema } from "../../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { StarPicker } from "@/components/shared/star-picker";
import { Skeleton } from "@/components/ui/skeleton";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface Props {
  productId: string;
  initialData?: Review;
}

export function ReviewForm({ productId, initialData }: Props) {
  const [isPreviewMode, setIsPreviewMode] = useState(!!initialData);

  const form = useForm<z.infer<typeof reviewSchema>>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      description: initialData?.description ?? "",
      rating: initialData?.rating ?? 0,
    },
  });

  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const createReview = useMutation(
    trpc.reviews.create.mutationOptions({
      onSuccess: () => {
        setIsPreviewMode(true);

        queryClient.invalidateQueries(
          trpc.reviews.getOne.queryFilter({
            productId,
          })
        );
      },
      onError: (error) => {
        toast.error(error.message || "Failed to create review");
      },
    })
  );

  const updateReview = useMutation(
    trpc.reviews.update.mutationOptions({
      onSuccess: () => {
        setIsPreviewMode(true);

        queryClient.invalidateQueries(
          trpc.reviews.getOne.queryFilter({
            productId,
          })
        );
      },
      onError: (error) => {
        toast.error(error.message || "Failed to update review");
      },
    })
  );

  const onSubmit = (data: z.infer<typeof reviewSchema>) => {
    if (initialData) {
      updateReview.mutate({
        reviewId: initialData.id,
        rating: data.rating,
        description: data.description,
      });
    } else {
      createReview.mutate({
        productId,
        rating: data.rating,
        description: data.description,
      });
    }
  };

  return (
    <div className="flex flex-col gap-y-2">
      <p>{isPreviewMode ? "Your rating" : "Liked it? Give it a rating"}</p>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-y-4"
        >
          <FormField
            control={form.control}
            name="rating"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <StarPicker
                    value={field.value}
                    onChange={field.onChange}
                    disabled={isPreviewMode}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    placeholder="Write your review here..."
                    disabled={isPreviewMode}
                    className="resize-none"
                    rows={isPreviewMode ? 10 : 3}
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          {!isPreviewMode && (
            <Button
              type="submit"
              variant={"elevated"}
              disabled={createReview.isPending || updateReview.isPending}
              size={"lg"}
              className="bg-black text-white hover:bg-pink-400 hover:text-primary w-fit"
            >
              {initialData ? "Update Review" : "Post Review"}
            </Button>
          )}
        </form>

        {isPreviewMode && (
          <Button
            type="button"
            variant={"elevated"}
            onClick={() => setIsPreviewMode(false)}
            size={"lg"}
            className="w-fit"
          >
            Edit
          </Button>
        )}
      </Form>
    </div>
  );
}

export function ReviewFormSkeleton() {
  return (
    <div className="flex flex-col gap-y-2">
      {/* Title skeleton */}
      <Skeleton className="h-6 w-48" />

      <div className="flex flex-col gap-y-4">
        {/* Star rating skeleton */}
        <div className="flex gap-x-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-6 w-6 rounded-full" />
          ))}
        </div>

        {/* Textarea skeleton */}
        <Skeleton className="h-20 w-full rounded-md" />

        {/* Button skeleton */}
        <Skeleton className="h-10 w-32 rounded-md" />
      </div>
    </div>
  );
}
