"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import { Box, Brush, Camera, Upload } from "lucide-react";
import { Header } from "@/components/Header";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/png"];
const PET_TYPES = ["Dog", "Cat", "Rabbit", "Other"] as const;
const SIZES = ["S", "M", "L"] as const;

export default function CustomOrderPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [petName, setPetName] = useState("");
  const [petType, setPetType] = useState<(typeof PET_TYPES)[number]>("Dog");
  const [size, setSize] = useState<(typeof SIZES)[number]>("M");
  const [note, setNote] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setError(null);
    setSuccessMessage(null);
    const file = event.target.files?.[0];
    if (!file) {
      setImagePreview(null);
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Please upload a JPG or PNG image.");
      setImagePreview(null);
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Image size must be 5MB or less.");
      setImagePreview(null);
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!imagePreview) {
      setError("Please upload a photo of your pet.");
      return;
    }

    if (!petName.trim()) {
      setError("Please enter your pet's name.");
      return;
    }

    if (!isSupabaseConfigured) {
      setError("Supabase is not configured. Please check .env.local.");
      return;
    }

    setSubmitting(true);
    try {
      const { error: insertError } = await supabase
        .from("custom_orders")
        .insert({
          pet_name: petName.trim(),
          pet_type: petType,
          size,
          note: note.trim(),
          image_url: imagePreview,
          status: "New",
        });

      if (insertError) {
        setError(`Failed to save order: ${insertError.message}`);
        return;
      }

      setSuccessMessage("Thank you! We received your custom order request.");
      setPetName("");
      setPetType("Dog");
      setSize("M");
      setNote("");
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch {
      setError("Unexpected error while submitting your custom order.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
        <div className="mb-8 max-w-prose space-y-2">
          <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Custom Pet Figurine Order
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Upload a clear photo of your pet and tell us how you would like
            your 3D printed figurine made.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-2"
          >
            <div className="space-y-2">
              <label
                htmlFor="pet-photo"
                className="block text-sm font-semibold text-foreground"
              >
                1. Pet Photo (JPG or PNG, max 5MB) *
              </label>
              <label
                htmlFor="pet-photo"
                className="flex cursor-pointer flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-border bg-secondary p-8 text-center transition-colors hover:border-primary"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
                  <Upload className="size-5" />
                </span>
                <span className="font-heading text-base font-semibold text-foreground">
                  Click to choose an image
                </span>
                <span className="text-xs text-muted-foreground">
                  JPG or PNG up to 5MB · Front or 3/4 angle works best
                </span>
                <input
                  ref={fileInputRef}
                  id="pet-photo"
                  type="file"
                  accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              {imagePreview && (
                <div className="mt-3 flex items-center gap-4 rounded-xl border border-border bg-secondary p-3">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-lg border border-border bg-card">
                    <Image
                      src={imagePreview}
                      alt="Pet preview"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Photo attached
                    </p>
                    <p className="text-xs font-medium text-success">
                      Ready for 3D sculpting
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="pet-name"
                className="block text-sm font-semibold text-foreground"
              >
                2. Pet Name *
              </label>
              <input
                id="pet-name"
                type="text"
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                placeholder="e.g. Buddy"
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary-container"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="pet-type"
                  className="block text-sm font-semibold text-foreground"
                >
                  3. Pet Type
                </label>
                <select
                  id="pet-type"
                  value={petType}
                  onChange={(e) =>
                    setPetType(e.target.value as (typeof PET_TYPES)[number])
                  }
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
                >
                  {PET_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="pet-size"
                  className="block text-sm font-semibold text-foreground"
                >
                  4. Size
                </label>
                <select
                  id="pet-size"
                  value={size}
                  onChange={(e) =>
                    setSize(e.target.value as (typeof SIZES)[number])
                  }
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
                >
                  {SIZES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="order-note"
                className="block text-sm font-semibold text-foreground"
              >
                5. Notes (optional)
              </label>
              <textarea
                id="order-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Pose, collar color, or any special details..."
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary-container"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-sm font-medium text-destructive"
              >
                {error}
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className="rounded-xl bg-success-container p-3.5 text-sm font-medium text-on-success-container"
              >
                {successMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-6 py-4 text-[15px] font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover disabled:opacity-60 sm:w-auto"
            >
              {submitting ? "Submitting..." : "Submit Custom Order"}
            </button>
          </form>

          <aside className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="font-heading text-xl font-bold text-foreground">
              How Custom Orders Work
            </h2>

            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                  <Camera className="size-4" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-semibold text-foreground">
                    Upload a favorite photo
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    Clear natural lighting helps us capture fur markings and
                    collar details.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                  <Box className="size-4" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-semibold text-foreground">
                    Approve your 3D proof
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    We prepare your 3D sculpt preview before printing so every
                    detail looks right.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                  <Brush className="size-4" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-semibold text-foreground">
                    Printed &amp; hand-finished
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    Eco-friendly matte PLA print, carefully packed and shipped
                    to your door.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
