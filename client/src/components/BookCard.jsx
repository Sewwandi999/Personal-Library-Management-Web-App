import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  BookOpen,
  BookmarkPlus,
  ExternalLink,
  Check,
} from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";

export default function BookCard({
  book,
  onSave,
  isSaved = false,
  isAuthenticated,
}) {
  const [saving, setSaving] = useState(false);
  const { volumeInfo = {} } = book || {};

  const thumbnail =
    volumeInfo.imageLinks?.thumbnail ||
    volumeInfo.imageLinks?.smallThumbnail;

  const description = volumeInfo.description
    ? volumeInfo.description.length > 150
      ? volumeInfo.description.substring(0, 150) + "..."
      : volumeInfo.description
    : "No description available.";

  const handleSave = async () => {
    if (!onSave) return;
    setSaving(true);
    try {
      await onSave(book);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardContent className="p-4">
        <div className="flex gap-4">

          {/* Book Cover */}
          <div className="flex-shrink-0 w-24 h-36">
            <ImageWithFallback
              src={thumbnail}
              alt={volumeInfo.title}
              className="w-full h-full object-cover rounded-md"
            />
          </div>

          {/* Book Info */}
          <div className="flex-1 min-w-0 space-y-2">
            <h3 className="font-semibold text-lg text-gray-900 line-clamp-2">
              {volumeInfo.title}
            </h3>

            {volumeInfo.authors && (
              <p className="text-sm text-gray-700">
                by {volumeInfo.authors.join(", ")}
              </p>
            )}

            <p className="text-sm text-gray-600 line-clamp-3">
              {description}
            </p>

            {volumeInfo.categories && (
              <div className="flex flex-wrap gap-1">
                {volumeInfo.categories.slice(0, 2).map((cat, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs">
                    {cat}
                  </Badge>
                ))}
              </div>
            )}

            <div className="flex items-center gap-3 text-xs text-gray-500">
              {volumeInfo.publishedDate && (
                <span>{new Date(volumeInfo.publishedDate).getFullYear()}</span>
              )}
              {volumeInfo.pageCount && (
                <span>{volumeInfo.pageCount} pages</span>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-2">
              {volumeInfo.infoLink && (
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="flex-1"
                >
                  <a
                    href={volumeInfo.infoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Details
                  </a>
                </Button>
              )}

              {isAuthenticated && (
                <Button
                  size="sm"
                  onClick={handleSave}
                  disabled={saving || isSaved}
                  className="flex-1"
                >
                  {isSaved ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Saved
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="w-4 h-4 mr-2" />
                      {saving ? "Saving..." : "Save to Library"}
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}
