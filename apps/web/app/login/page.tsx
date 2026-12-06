"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Halaman login lama: login kini langsung di /admin.
export default function LoginPage() {
  const router = useRouter();
  useEffect(() => router.replace("/admin"), [router]);
  return null;
}
