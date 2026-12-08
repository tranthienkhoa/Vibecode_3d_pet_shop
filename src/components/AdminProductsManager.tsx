"use client";

import Image from "next/image";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2, Upload } from "lucide-react";
import type { Product } from "@/data/products";
import { useToast } from "@/context/ToastContext";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

interface AdminProductsManagerProps {
  initialProducts: Product[];
  isSupabaseConfigured: boolean;
  initialError: string | null;
}

function slugify(name: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${base || "pet"}-${Date.now().toString(36).slice(-4)}`;
}

export function AdminProductsManager({
  initialProducts,
  isSupabaseConfigured,
  initialError,
}: AdminProductsManagerProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [size, setSize] = useState("10cm");
  const [modelUrl, setModelUrl] = useState("");

  const [bulkText, setBulkText] = useState("");
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState<string | null>(initialError);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  function openAddForm() {
    setEditingId(null);
    setName("");
    setPrice("");
    setImage("");
    setSelectedFile(null);
    setFilePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setDescription("");
    setSize("10cm");
    setModelUrl("");
    setError(null);
    setStatusMessage(null);
    setFormOpen(true);
  }

  function openEditForm(product: Product) {
    setEditingId(product.id);
    setName(product.name);
    setPrice(String(product.price));
    setImage(product.image);
    setSelectedFile(null);
    setFilePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setDescription(product.description);
    setSize(product.size || "10cm");
    setModelUrl(product.model_url ?? "");
    setError(null);
    setStatusMessage(null);
    setFormOpen(true);
  }

  function handleImageFileChange(event: ChangeEvent<HTMLInputElement>) {
    setError(null);
    const file = event.target.files?.[0];
    if (!file) {
      setSelectedFile(null);
      setFilePreview(null);
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setError("Please choose a JPG, PNG, or WEBP image.");
      setSelectedFile(null);
      setFilePreview(null);
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError("Image size must be 5MB or less.");
      setSelectedFile(null);
      setFilePreview(null);
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFilePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setStatusMessage(null);

    if (!isSupabaseConfigured) {
      setError("Supabase is not configured in .env.local.");
      return;
    }

    const parsedPrice = Number(price);
    if (!name.trim() || !description.trim()) {
      setError("Please fill in Name and Description.");
      return;
    }
    if (!selectedFile && !image.trim()) {
      setError("Please upload an image or enter an Image URL.");
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setError("Price must be a positive number.");
      return;
    }

    setSaving(true);
    try {
      let finalImageUrl = image.trim();
      if (selectedFile) {
        const uploadForm = new FormData();
        uploadForm.append("file", selectedFile);
        const uploadRes = await fetch("/api/admin/upload", {
          method: "POST",
          body: uploadForm,
        });
        const uploadJson = (await uploadRes.json()) as {
          publicUrl?: string;
          error?: string;
        };
        if (!uploadRes.ok || !uploadJson.publicUrl) {
          setError(`Image upload failed: ${uploadJson.error ?? "Upload failed."}`);
          return;
        }
        finalImageUrl = uploadJson.publicUrl;
      }

      if (!finalImageUrl) {
        setError("Image URL cannot be empty.");
        return;
      }

      const payload = {
        name: name.trim(),
        price: Math.round(parsedPrice),
        image: finalImageUrl,
        description: description.trim(),
        size: size.trim() || "10cm",
        material: "PLA",
        model_url: modelUrl.trim() || null,
      };

      if (editingId) {
        const res = await fetch("/api/admin/products", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editingId, ...payload }),
        });
        const resJson = (await res.json()) as { error?: string };

        if (!res.ok) {
          setError(`Failed to update product: ${resJson.error ?? "Request failed."}`);
          return;
        }

        setProducts((prev) =>
          prev.map((item) =>
            item.id === editingId ? { ...item, ...payload } : item
          )
        );
        setStatusMessage(`Updated "${payload.name}".`);
        showToast(`Updated "${payload.name}"`);
      } else {
        const newId = slugify(payload.name);
        const newProduct: Product = { id: newId, ...payload };

        const res = await fetch("/api/admin/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newProduct),
        });
        const resJson = (await res.json()) as { error?: string };

        if (!res.ok) {
          setError(`Failed to add product: ${resJson.error ?? "Request failed."}`);
          return;
        }

        setProducts((prev) => [newProduct, ...prev]);
        setStatusMessage(`Added "${payload.name}".`);
        showToast(`Saved "${payload.name}"`);
      }

      setFormOpen(false);
      setEditingId(null);
      setSelectedFile(null);
      setFilePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      router.refresh();
    } catch {
      setError("Unexpected error while saving product.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product: Product) {
    setError(null);
    setStatusMessage(null);

    if (!isSupabaseConfigured) {
      setError("Supabase is not configured in .env.local.");
      return;
    }

    const confirmed = window.confirm(
      `Delete "${product.name}"? This cannot be undone.`
    );
    if (!confirmed) {
      return;
    }

    try {
      const res = await fetch(
        `/api/admin/products?id=${encodeURIComponent(product.id)}`,
        { method: "DELETE" }
      );
      const resJson = (await res.json()) as { error?: string };

      if (!res.ok) {
        setError(`Failed to delete product: ${resJson.error ?? "Request failed."}`);
        return;
      }

      setProducts((prev) => prev.filter((item) => item.id !== product.id));
      setStatusMessage(`Deleted "${product.name}".`);
      showToast(`Deleted "${product.name}"`);
      router.refresh();
    } catch {
      setError("Unexpected error while deleting product.");
    }
  }

  async function handleBulkImport() {
    setError(null);
    setStatusMessage(null);

    if (!isSupabaseConfigured) {
      setError("Supabase is not configured in .env.local.");
      return;
    }

    const lines = bulkText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length === 0) {
      setError("Paste at least one product line to import.");
      return;
    }

    const parsedRows: Product[] = [];
    for (let i = 0; i < lines.length; i += 1) {
      const parts = lines[i].split("|").map((part) => part.trim());
      if (parts.length < 4) {
        setError(
          `Line ${i + 1} must follow: Name | Price | Image URL | Description`
        );
        return;
      }
      const [rowName, rowPriceRaw, rowImage, ...restDesc] = parts;
      const rowPrice = Number(rowPriceRaw);
      const rowDesc = restDesc.join(" | ").trim();

      if (!rowName || !rowImage || !rowDesc || !Number.isFinite(rowPrice) || rowPrice <= 0) {
        setError(`Line ${i + 1} has invalid name, price, image URL, or description.`);
        return;
      }

      parsedRows.push({
        id: `${slugify(rowName)}-${i}`,
        name: rowName,
        price: Math.round(rowPrice),
        image: rowImage,
        description: rowDesc,
        size: "10cm",
        material: "PLA",
      });
    }

    setImporting(true);
    try {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ products: parsedRows }),
      });
      const resJson = (await res.json()) as { error?: string };

      if (!res.ok) {
        setError(`Bulk import failed: ${resJson.error ?? "Request failed."}`);
        return;
      }

      setProducts((prev) => [...parsedRows, ...prev]);
      setBulkText("");
      setStatusMessage(`Imported ${parsedRows.length} products.`);
      showToast(`Imported ${parsedRows.length} products`);
      router.refresh();
    } catch {
      setError("Unexpected error during bulk import.");
    } finally {
      setImporting(false);
    }
  }

  return (
    <div className="mt-8 space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm font-semibold text-muted-foreground tabular-nums">
          {products.length} products in catalog
        </p>
        <button
          type="button"
          onClick={openAddForm}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
        >
          <Plus className="size-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm font-medium text-destructive"
        >
          {error}
        </div>
      )}

      {statusMessage && (
        <div
          role="status"
          className="rounded-2xl bg-success-container p-4 text-sm font-medium text-on-success-container"
        >
          {statusMessage}
        </div>
      )}

      {formOpen && (
        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
        >
          <h2 className="font-heading text-xl font-bold text-foreground">
            {editingId ? "Edit Product" : "Add New Product"}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5 sm:col-span-2">
              <label
                htmlFor="product-name"
                className="block text-sm font-semibold text-foreground"
              >
                Name *
              </label>
              <input
                id="product-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Beagle Figurine"
                className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="product-price"
                className="block text-sm font-semibold text-foreground"
              >
                Price (USD) *
              </label>
              <input
                id="product-price"
                type="number"
                min={1}
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="39"
                className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground outline-none tabular-nums focus:border-primary focus:ring-2 focus:ring-primary-container"
              />
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-secondary/50 p-4">
            <div className="space-y-1.5">
              <label
                htmlFor="product-image-file"
                className="block text-sm font-semibold text-foreground"
              >
                Upload Image (JPG, PNG, WEBP, max 5MB)
              </label>
              <label
                htmlFor="product-image-file"
                className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-border bg-card p-4 text-center transition-colors hover:border-primary"
              >
                <Upload className="size-5 text-on-primary-container" />
                <span className="text-sm font-semibold text-foreground">
                  Choose File
                </span>
                <span className="text-xs text-muted-foreground">
                  JPG, PNG, or WEBP up to 5MB
                </span>
                <input
                  ref={fileInputRef}
                  id="product-image-file"
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  onChange={handleImageFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            {(filePreview || image.trim()) && (
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
                <img
                  src={filePreview || image.trim()}
                  alt="Product preview"
                  className="size-16 shrink-0 rounded-lg bg-secondary object-cover"
                />
                <div className="min-w-0">
                  {selectedFile ? (
                    <>
                      <p className="truncate text-sm font-semibold text-foreground">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-muted-foreground tabular-nums">
                        {formatFileSize(selectedFile.size)} · Ready to upload
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-foreground">
                        Current Image
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        Kept unless a new file is chosen
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5 sm:col-span-2">
                <label
                  htmlFor="product-image"
                  className="block text-sm font-semibold text-foreground"
                >
                  Or paste Image URL
                </label>
                <input
                  id="product-image"
                  type="url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="product-size"
                  className="block text-sm font-semibold text-foreground"
                >
                  Size
                </label>
                <input
                  id="product-size"
                  type="text"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  placeholder="10cm"
                  className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="product-model-url"
              className="block text-sm font-semibold text-foreground"
            >
              Model .glb URL (optional)
            </label>
            <input
              id="product-model-url"
              type="url"
              value={modelUrl}
              onChange={(e) => setModelUrl(e.target.value)}
              placeholder="https://.../model.glb"
              className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="product-description"
              className="block text-sm font-semibold text-foreground"
            >
              Description *
            </label>
            <textarea
              id="product-description"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description of the 3D pet figurine..."
              className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => {
                setFormOpen(false);
                setEditingId(null);
              }}
              className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {products.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-10 text-center text-muted-foreground shadow-sm">
          No products found in Supabase.
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:p-5"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={64}
                  height={64}
                  loading="lazy"
                  className="size-16 shrink-0 rounded-xl bg-secondary object-cover"
                />
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      {product.name}
                    </h3>
                    <span className="rounded-full bg-primary-container px-2.5 py-0.5 text-xs font-semibold text-on-primary-container tabular-nums">
                      ${product.price}
                    </span>
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                      {product.size}
                    </span>
                  </div>
                  <p className="line-clamp-1 text-sm text-muted-foreground">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditForm(product)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <Pencil className="size-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(product)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-destructive/30 bg-card px-3.5 py-2 text-xs font-semibold text-destructive transition-colors hover:bg-destructive/10"
                >
                  <Trash2 className="size-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <section className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div>
          <h2 className="font-heading text-xl font-bold text-foreground">
            Bulk Import Products
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Paste one product per line using the format:{" "}
            <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-foreground">
              Name | Price | Image URL | Description
            </code>
          </p>
        </div>

        <textarea
          rows={5}
          value={bulkText}
          onChange={(e) => setBulkText(e.target.value)}
          placeholder={
            "Beagle Figurine | 39 | https://images.unsplash.com/photo-... | Cute 10cm Beagle figurine\nPug Figurine | 42 | https://images.unsplash.com/photo-... | Playful sitting Pug sculpt"
          }
          className="w-full rounded-xl border border-border bg-card px-4 py-3 font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary-container"
        />

        <button
          type="button"
          disabled={importing}
          onClick={handleBulkImport}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover disabled:opacity-60"
        >
          <Upload className="size-4" />
          <span>{importing ? "Importing..." : "Import"}</span>
        </button>
      </section>
    </div>
  );
}
