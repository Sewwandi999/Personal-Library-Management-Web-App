import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { Search } from "lucide-react";


function Command({ className = "", ...props }) {
  return (
    <CommandPrimitive
      className={`flex h-full w-full flex-col overflow-hidden rounded-md bg-white text-black ${className}`}
      {...props}
    />
  );
}


function CommandInput({ className = "", ...props }) {
  return (
    <div className="flex items-center gap-2 border-b px-3">
      <Search size={16} opacity={0.5} />
      <CommandPrimitive.Input
        className={`flex h-10 w-full bg-transparent text-sm outline-none ${className}`}
        {...props}
      />
    </div>
  );
}


function CommandList({ className = "", ...props }) {
  return (
    <CommandPrimitive.List
      className={`max-h-[300px] overflow-y-auto ${className}`}
      {...props}
    />
  );
}


function CommandEmpty(props) {
  return (
    <CommandPrimitive.Empty
      className="py-6 text-center text-sm opacity-60"
      {...props}
    />
  );
}


function CommandGroup({ className = "", ...props }) {
  return (
    <CommandPrimitive.Group
      className={`p-1 text-sm ${className}`}
      {...props}
    />
  );
}


function CommandItem({ className = "", ...props }) {
  return (
    <CommandPrimitive.Item
      className={`flex cursor-pointer items-center rounded px-2 py-1.5 text-sm aria-selected:bg-gray-200 ${className}`}
      {...props}
    />
  );
}


function CommandSeparator({ className = "", ...props }) {
  return (
    <CommandPrimitive.Separator
      className={`my-1 h-px bg-gray-200 ${className}`}
      {...props}
    />
  );
}


function CommandShortcut({ className = "", ...props }) {
  return (
    <span
      className={`ml-auto text-xs tracking-widest opacity-60 ${className}`}
      {...props}
    />
  );
}

export {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
};
