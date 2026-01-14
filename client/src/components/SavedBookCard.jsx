import { useState } from "react";
import { BookOpen, Trash2, Edit, ExternalLink } from "lucide-react";

import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

import { ImageWithFallback } from "./ImageWithFallback";

const statusColors = {
  "Want to Read": "bg-blue-100 text-blue-800",
  Reading: "bg-amber-100 text-amber-800",
  Completed: "bg-green-100 text-green-800",
};

export default function SavedBookCard({ book, onUpdate, onDelete }) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [status, setStatus] = useState(book.status);
  const [review, setReview] = useState(book.personalReview || "");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onUpdate(book._id, {
        status,
        personalReview: review,
      });
      setIsEditOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm("Remove this book from your library?")) {
      onDelete(book._id);
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Cover */}
          <div className="flex-shrink-0">
            {book.thumbnail ? (
              <ImageWithFallback
                src={book.thumbnail}
                alt={book.title}
                className="w-24 h-36 rounded-md object-cover"
              />
            ) : (
              <div className="w-24 h-36 bg-indigo-100 rounded-md flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-indigo-600" />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {book.title}
                </h3>
                {book.subtitle && (
                  <p className="text-sm text-gray-600">
                    {book.subtitle}
                  </p>
                )}
              </div>

              <Badge className={statusColors[book.status]}>
                {book.status}
              </Badge>
            </div>

            {book.authors?.length > 0 && (
              <p className="text-sm text-gray-700 mt-1">
                by {book.authors.join(", ")}
              </p>
            )}

            {book.description && (
              <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                {book.description}
              </p>
            )}

            {book.personalReview && (
              <div className="bg-indigo-50 p-3 rounded-md mt-3">
                <p className="text-xs font-semibold text-indigo-900 mb-1">
                  Your Review
                </p>
                <p className="text-sm text-indigo-800 italic">
                  “{book.personalReview}”
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-2 mt-4">
              {book.googleBooksLink && (
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={book.googleBooksLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View
                  </a>
                </Button>
              )}

              <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Book</DialogTitle>
                    <DialogDescription>
                      Update reading status and personal review
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4">
                    <div>
                      <Label>Status</Label>
                      <Select value={status} onValueChange={setStatus}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Want to Read">
                            Want to Read
                          </SelectItem>
                          <SelectItem value="Reading">
                            Reading
                          </SelectItem>
                          <SelectItem value="Completed">
                            Completed
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Personal Review</Label>
                      <Textarea
                        rows={4}
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 mt-4">
                    <Button
                      variant="outline"
                      onClick={() => setIsEditOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button onClick={handleSave} disabled={saving}>
                      {saving ? "Saving..." : "Save"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Button
                variant="destructive"
                size="sm"
                onClick={handleDelete}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Remove
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
