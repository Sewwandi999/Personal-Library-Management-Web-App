import { useState } from "react";

export function ImageWithFallback({
  src,
  alt,
  className = "",
}) {
  const [error, setError] = useState(false);

  if (!src || error) {
    return (
      <div className="flex items-center justify-center bg-gray-100 text-gray-500 text-sm h-full w-full rounded">
        No Image
      </div>
    );
  }

  return (
    <img
      src={src.replace("http://", "https://")}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      loading="lazy"
    />
  );
}
