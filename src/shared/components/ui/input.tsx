import { mergeClass } from "@shared/libs";
import type * as React from "react";

const Input = ({
  ref,
  className,
  type,
  ...props
}: React.ComponentProps<"input"> & {
  ref?: React.RefCallback<HTMLInputElement | null>;
}) => (
  <input
    className={mergeClass(
      "flex h-10 w-full rounded-xl border-2 border-border bg-input px-3 py-2 text-sm file:border-0 file:bg-transparent file:font-medium file:text-foreground file:text-sm placeholder:text-foreground/60 focus-visible:border-primary focus-visible:outline-hidden focus-visible:ring-0 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
      className
    )}
    ref={ref}
    type={type}
    {...props}
  />
);
Input.displayName = "Input";

export { Input };
