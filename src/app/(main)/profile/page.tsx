"use client";

import { useState, useEffect } from "react";
import { useMe } from "@/hooks/useMe";
import { useUpdateProfile } from "@/hooks/useUpdateProfile";

export default function ProfilePage() {
  const { data, loading } = useMe();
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
  try {
    await updateProfile({
      variables: {
        input: {
          name: formData.name,
          phone: formData.phone,
          avatar: formData.avatar,
          addresses: formData.addresses,
        },
      },
    });

    alert("Profile updated successfully!");
  } catch (error: any) {
    alert(error.message);
  }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="mx-auto max-w-5xl p-8">

      <h1 className="mb-8 text-3xl font-bold">
        My Profile
      </h1>

      <div className="rounded-xl border bg-white p-8 shadow-sm">

        <div className="mb-10 flex items-center gap-6">

          <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border bg-gray-100">

            {formData.avatar ? (
              <img
                src={formData.avatar}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-5xl">
                👤
              </span>
            )}

          </div>

          <div>

            <input
              name="avatar"
              value={formData.avatar}
              onChange={handleChange}
              placeholder="Avatar URL"
              className="w-96 rounded-md border p-3"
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
          disabled={updating}
          className="mt-10 rounded-lg bg-black px-8 py-3 text-white disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          {updating ? "Saving..." : "Save Changes"}
        </button>

      </div>
    </div>
  );
}