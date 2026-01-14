import * as React from "react";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { Check, ChevronRight, Circle } from "lucide-react";


function ContextMenu(props) {
  return <ContextMenuPrimitive.Root {...props} />;
}

function ContextMenuTrigger(props) {
  return <ContextMenuPrimitive.Trigger {...props} />;
}


function ContextMenuContent({ className = "", ...props }) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content
        className={`z-50 min-w-[160px] rounded-md border bg-white p-1 shadow-md ${className}`}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  );
}


function ContextMenuItem({ className = "", ...props }) {
  return (
    <ContextMenuPrimitive.Item
      className={`flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-gray-100 ${className}`}
      {...props}
    />
  );
}


function ContextMenuCheckboxItem({ className = "", children, ...props }) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      className={`relative flex cursor-pointer items-center gap-2 rounded py-1.5 pl-8 pr-2 text-sm hover:bg-gray-100 ${className}`}
      {...props}
    >
      <span className="absolute left-2">
        <ContextMenuPrimitive.ItemIndicator>
          <Check size={14} />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  );
}


function ContextMenuRadioGroup(props) {
  return <ContextMenuPrimitive.RadioGroup {...props} />;
}

function ContextMenuRadioItem({ className = "", children, ...props }) {
  return (
    <ContextMenuPrimitive.RadioItem
      className={`relative flex cursor-pointer items-center gap-2 rounded py-1.5 pl-8 pr-2 text-sm hover:bg-gray-100 ${className}`}
      {...props}
    >
      <span className="absolute left-2">
        <ContextMenuPrimitive.ItemIndicator>
          <Circle size={8} fill="currentColor" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  );
}


function ContextMenuLabel({ className = "", ...props }) {
  return (
    <ContextMenuPrimitive.Label
      className={`px-2 py-1.5 text-sm font-medium ${className}`}
      {...props}
    />
  );
}


function ContextMenuSeparator({ className = "", ...props }) {
  return (
    <ContextMenuPrimitive.Separator
      className={`my-1 h-px bg-gray-200 ${className}`}
      {...props}
    />
  );
}


function ContextMenuSub(props) {
  return <ContextMenuPrimitive.Sub {...props} />;
}

function ContextMenuSubTrigger({ className = "", children, ...props }) {
  return (
    <ContextMenuPrimitive.SubTrigger
      className={`flex cursor-pointer items-center rounded px-2 py-1.5 text-sm hover:bg-gray-100 ${className}`}
      {...props}
    >
      {children}
      <ChevronRight className="ml-auto" size={14} />
    </ContextMenuPrimitive.SubTrigger>
  );
}

function ContextMenuSubContent({ className = "", ...props }) {
  return (
    <ContextMenuPrimitive.SubContent
      className={`min-w-[160px] rounded-md border bg-white p-1 shadow-md ${className}`}
      {...props}
    />
  );
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
};
