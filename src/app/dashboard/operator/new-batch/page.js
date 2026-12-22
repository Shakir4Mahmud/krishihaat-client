"use client";

import { useAuth } from "@/lib/auth-context";
import { NewBatchForm } from "@/components/dashboard/operator/NewBatchForm";
import { Spinner } from "@/components/ui/Spinner";
import { AlertCircle } from "lucide-react";

export default function NewBatchPage() {
  const { user, loading } = useAuth();

  if (loading) return <Spinner label="Checking your account" />;
  if (!user?.isVerified) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16">
        <div className="surface flex items-start gap-3 border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
          <AlertCircle size={20} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Your grower account is awaiting verification</p>
            <p className="mt-1">
              An admin will review your farm details. You can prepare batches, but publishing is enabled after approval.
            </p>
          </div>
        </div>
      </div>
    );
  }
  return <NewBatchForm />;
}