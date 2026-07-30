"use client";

import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";
import DashboardContent from "./DashboardContent";

export default function DashboardPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <DashboardContent />
    </Suspense>
  );
}