"use client";

import { useState, useEffect,useRef } from "react";
import { useMe } from "@/hooks/useMe";
import { useUpdateProfile } from "@/hooks/useUpdateProfile";
import { Camera } from "lucide-react";
import { uploadImage } from "@/services/cloudinary";
import { toast } from "sonner";

export default function ProfilePage() {
  const { data, loading } = useMe();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [saving, setSaving] = useState(false);
  const [updateProfile, { loading: updating }] = useUpdateProfile();

  const [formData, setFormData] = useState({
  name: "",
  phone: "",
  avatar: "",
  addresses: [
    {
      fullName: "",
      phone: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      country: "",
      pincode: "",
      isDefault: true,
    },
  ],
});

 useEffect(() => {
  if (!data?.me) return;

  const address = data.me.addresses?.[0];

  setFormData({
    name: data.me.name || "",
    phone: data.me.phone || "",
    avatar: data.me.avatar || "",
    addresses: [
      {
        fullName: address?.fullName || "",
        phone: address?.phone || data.me.phone || "",
        addressLine1: address?.addressLine1 || "",
        addressLine2: address?.addressLine2 || "",
        city: address?.city || "",
        state: address?.state || "",
        country: address?.country || "",
        pincode: address?.pincode || "",
        isDefault: address?.isDefault ?? true,
      },
    ],
  });
}, [data]);

  const handleChange = (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};
const handleAddressChange = (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    addresses: prev.addresses.map((address, index) =>
      index === 0
        ? {
            ...address,
            [name]: value,
          }
        : address
    ),
  }));
};

  const handleSave = async () => {
  if (saving) return;

  setSaving(true);

  try {
    let avatarUrl = formData.avatar;

    // Upload image first (if selected)
    if (selectedFile) {
      avatarUrl = await uploadImage(selectedFile);
    }

    // Then update profile
    await updateProfile({
      variables: {
        input: {
          name: formData.name,
          phone: formData.phone,
          avatar: avatarUrl,
          addresses: formData.addresses,
        },
      },
    });

    setSelectedFile(null);

    setFormData((prev) => ({
      ...prev,
      avatar: avatarUrl,
    }));
    toast.success("Profile updated successfully!");
  } catch (error: any) {
    toast.error(error.message || "Something went wrong.");
  } finally {
    setSaving(false);
  }
};
  const handleImageSelect = (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const file = e.target.files?.[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    toast.warning("Please select a valid image.");
    return;
  }

  setSelectedFile(file);

  setFormData((prev) => ({
    ...prev,
    avatar: URL.createObjectURL(file),
  }));
};

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="mx-auto max-w-5xl p-8">

      <h1 className="mb-8 text-3xl font-bold">
        My Profile
      </h1>

      <div className="rounded-xl border bg-white p-8 shadow-sm">
       <div className="mb-10 flex justify-center">
          <div className="relative">
            <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-2 border-gray-300 bg-gray-100">
              {formData.avatar ? (
                <img
                  src={formData.avatar}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-5xl">👤</span>
              )}
            </div>
            <button
            type="button"
            onClick={handleCameraClick}
            disabled={saving}
            className="absolute bottom-1 right-1 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white shadow-lg transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Camera size={18} />
          </button>
            <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/webp"
            className="hidden"
            onChange={handleImageSelect}
            disabled={saving}
          />
          </div>
      </div>

        <h2 className="mb-5 text-xl font-semibold">
          Personal Information
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          <input
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="rounded-md border p-3"
          />

          <input
            value={data?.me?.email ?? ""}
            disabled
            className="cursor-not-allowed rounded-md border bg-gray-100 p-3"
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="rounded-md border p-3"
          />

        </div>

        <h2 className="mb-5 mt-10 text-xl font-semibold">
          Address
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          <input
            name="fullName"
            placeholder="Full Name"
            value={formData.addresses[0].fullName}
            onChange={handleAddressChange}
            className="rounded-md border p-3"
          />

          <input
            name="addressLine1"
            placeholder="Address Line 1"
            value={formData.addresses[0].addressLine1}
            onChange={handleAddressChange}
            className="rounded-md border p-3"
          />

          <input
            name="addressLine2"
            placeholder="Address Line 2"
            value={formData.addresses[0].addressLine2}
            onChange={handleAddressChange}
            className="rounded-md border p-3"
          />

          <input
            name="city"
            placeholder="City"
            value={formData.addresses[0].city}
            onChange={handleAddressChange}
            className="rounded-md border p-3"
          />

          <input
            name="state"
            placeholder="State"
            value={formData.addresses[0].state}
            onChange={handleAddressChange}
            className="rounded-md border p-3"
          />

          <input
            name="country"
            placeholder="Country"
            value={formData.addresses[0].country}
            onChange={handleAddressChange}
            className="rounded-md border p-3"
          />

          <input
            name="pincode"
            placeholder="Pincode"
            value={formData.addresses[0].pincode}
            onChange={handleAddressChange}
            className="rounded-md border p-3"
          />

        </div>

     <button
        type="button"
        onClick={handleSave}
        disabled={saving}
        className="mt-10 cursor-pointer rounded-lg bg-black px-8 py-3 text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save Changes"}
      </button>

      </div>
    </div>
  );
}