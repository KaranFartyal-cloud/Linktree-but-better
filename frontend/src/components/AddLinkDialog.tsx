import { useState } from "react";
import { Plus } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useAppDispatch, useAppSelector } from "@/app/hooks";

import { createLink } from "@/features/links/linksApi";

const AddLinkDialog = () => {
  const dispatch = useAppDispatch();

  const saving = useAppSelector((state) => state.links.saving);

  const [open, setOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");

    // Basic validation

    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }

    if (!url.trim()) {
      setError("Please enter a URL.");
      return;
    }

    // Add protocol if user doesn't provide it

    let formattedUrl = url.trim();

    if (
      !formattedUrl.startsWith("http://") &&
      !formattedUrl.startsWith("https://")
    ) {
      formattedUrl = `https://${formattedUrl}`;
    }

    try {
      await dispatch(
        createLink({
          title: title.trim(),
          url: formattedUrl,
        }),
      );

      // Reset form

      setTitle("");
      setUrl("");

      setOpen(false);
    } catch (error: any) {
      setError(error?.message || "Failed to add link.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button className="h-11 rounded-full w-full bg-[#96B696] font-medium text-[#102016] hover:bg-[#86A886] sm:h-12">
          <Plus className="mr-1 h-5 w-5" />
          Add
        </Button>
      </DialogTrigger>

      <DialogContent className="w-[calc(100%-32px)] rounded-2xl sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Add a link</DialogTitle>

          <DialogDescription>
            Add a website or social profile to your Linkora page.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 space-y-5">
          {/* Title */}

          <div className="space-y-2">
            <label className="text-sm font-medium">Title</label>

            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="My Website"
              autoFocus
            />
          </div>

          {/* URL */}

          <div className="space-y-2">
            <label className="text-sm font-medium">URL</label>

            <Input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              type="url"
            />
          </div>

          {/* Error */}

          {error && <p className="text-sm text-red-500">{error}</p>}

          {/* Submit */}

          <Button
            type="submit"
            disabled={saving}
            className="w-full rounded-full bg-[#96B696] text-[#102016] hover:bg-[#86A886]"
          >
            {saving ? "Adding..." : "Add link"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddLinkDialog;
