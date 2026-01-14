import * as React from 'react';

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

function Alert({ className, variant = 'default', ...props }) {
  const base =
    'relative w-full rounded-lg border px-4 py-3 text-sm grid grid-cols-[0_1fr] gap-y-0.5 items-start';

  const variants = {
    default: 'bg-white text-gray-900',
    destructive: 'bg-white text-red-600 border-red-200',
  };

  return (
    <div
      role="alert"
      className={cn(base, variants[variant], className)}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }) {
  return (
    <div
      className={cn(
        'col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight',
        className
      )}
      {...props}
    />
  );
}

function AlertDescription({ className, ...props }) {
  return (
    <div
      className={cn(
        'col-start-2 text-sm text-gray-600 [&_p]:leading-relaxed',
        className
      )}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription };
