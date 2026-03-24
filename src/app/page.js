"use client";
import "../globals.css";
import { useEffect } from "react";
import { useRouter } from "next/navigation"; 
import { useAuth } from "../hooks/useAuth";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        // Redirect based on role
        if (user.role === "admin") router.push("/admin");
        else if (user.role === "manager") router.push("/manager");
        else router.push("/member");
      } else {
        router.push("/login");
      }
    }
  }, [user, loading, router]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="loader">Loading...</div>
      </div>
    );
  return null;
}
