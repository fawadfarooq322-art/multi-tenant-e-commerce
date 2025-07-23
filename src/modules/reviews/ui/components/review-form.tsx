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

  const onSubmit = (data: z.infer<typeof reviewSchema>) => {
    console.log(data);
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
              disabled={false}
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
