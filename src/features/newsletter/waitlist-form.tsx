"use client";

import { newsletterService } from "@features/newsletter";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  Input,
} from "@shared/components";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { SuccessJoinWaitlistDialog } from "./success-join-waitlist-dialog";

const formSchema = z.object({
  email: z
    .string()
    .min(2, "Must be at least 2 characters")
    .email("Opps, your email is look bad"),
});

export function WaitlistForm() {
  const [isOpenModal, setOpenModal] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    await newsletterService
      .subscribe(values)
      .then(() => {
        form.reset();
        setOpenModal(true);
      })
      .catch(() => {
        form.setError("email", { message: "Opps, something bad happen" });
      });
  }

  return (
    <>
      <Form {...form}>
        <form
          className="flex w-full tablet:flex-row flex-col gap-2"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="flex grow flex-col">
                <FormControl>
                  <Input placeholder="Your email address" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">
            Join waiting list
            <i className="fi fi-br-paper-plane" />
          </Button>
        </form>
      </Form>

      <SuccessJoinWaitlistDialog
        onOpenChange={setOpenModal}
        open={isOpenModal}
      />
    </>
  );
}
