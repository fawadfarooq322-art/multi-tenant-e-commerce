"use client";

import { NoResultsFound } from "@/components/shared/no-results-found";

export default function ErrorPage() {
  return (
    <div className="px-4 lg:px-12 py-10">
      <NoResultsFound message="Something went wrong" />
    </div>
  );
}
