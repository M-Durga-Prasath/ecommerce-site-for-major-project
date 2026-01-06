import { useState } from "react";

export default function Settings() {
  const [preview, setPreview] = useState(null);

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
  }

  return (
    <div className="mx-auto max-w-4xl px-10 py-12">
      <h1
        className="
          mb-8 text-2xl font-semibold
          text-neutral-900 tracking-tight
        "
      >
        Settings
      </h1>

      <div
        className="
          space-y-10 rounded-xl
          border border-neutral-200/60
          bg-white
          p-8
        "
      >
        {/* Image Upload */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Upload */}
          <div>
            <h2 className="mb-2 text-sm font-medium text-neutral-700">
              Profile Image (for Virtual Try-On)
            </h2>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="
                block w-full text-sm text-neutral-500
                file:mr-4 file:rounded-md file:border-0
                file:bg-neutral-900 file:px-4 file:py-2
                file:text-white
                hover:file:bg-neutral-800
                transition
              "
            />

            <p className="mt-2 text-xs text-neutral-500">
              Optional. Required only when using Try-On.
            </p>
          </div>

          {/* Preview */}
          {preview && (
            <div className="flex items-start justify-center">
              <img
                src={preview}
                alt="User Preview"
                className="
                  h-48 w-48
                  rounded-xl
                  object-cover
                  border border-neutral-200
                  bg-neutral-100
                "
              />
            </div>
          )}
        </div>

        {/* Measurements */}
        <div>
          <h2 className="mb-4 text-sm font-medium text-neutral-700">
            Body Measurements (Optional)
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Height (cm)" placeholder="e.g. 170" />
            <Input label="Shoulder Width (cm)" placeholder="e.g. 42" />
            <Input label="Chest (cm)" placeholder="e.g. 96" />
            <Input label="Waist (cm)" placeholder="e.g. 82" />
            <Input label="Hip (cm)" placeholder="e.g. 98" />
          </div>

          <p className="mt-3 text-xs text-neutral-500">
            These measurements help improve virtual try-on accuracy.
          </p>
        </div>
      </div>
    </div>
  );
}

function Input({ label, placeholder }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-neutral-600">
        {label}
      </label>
      <input
        type="number"
        placeholder={placeholder}
        className="
          w-full rounded-md
          border border-neutral-300
          px-3 py-2 text-sm
          text-neutral-900
          placeholder:text-neutral-400
          focus:border-neutral-900
          focus:outline-none
        "
      />
    </div>
  );
}
