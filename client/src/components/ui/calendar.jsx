import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

import { buttonVariants } from "./button";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Calendar({
  className,
  classNames = {},
  showOutsideDays = true,
  mode,
  ...props
}) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row gap-2",
        month: "flex flex-col gap-4",
        caption: "flex justify-center pt-1 relative items-center w-full",
        caption_label: "text-sm font-medium",
        nav: "flex items-center gap-1",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse",
        head_row: "flex",
        head_cell: "text-gray-500 rounded-md w-8 text-xs",
        row: "flex w-full mt-2",
        cell: cn(
          "relative p-0 text-center text-sm focus-within:z-20",
          mode === "range"
            ? "first:rounded-l-md last:rounded-r-md"
            : "rounded-md"
        ),
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-8 w-8 p-0 font-normal"
        ),
        day_selected:
          "bg-indigo-600 text-white hover:bg-indigo-600 focus:bg-indigo-600",
        day_today: "bg-gray-200",
        day_outside: "text-gray-400",
        day_disabled: "text-gray-400 opacity-50",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ className }) => (
          <ChevronLeft className={cn("h-4 w-4", className)} />
        ),
        IconRight: ({ className }) => (
          <ChevronRight className={cn("h-4 w-4", className)} />
        ),
      }}
      mode={mode}
      {...props}
    />
  );
}

export { Calendar };
