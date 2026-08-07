"use client";

import { ClerkProvider } from "@clerk/clerk-react";
import React from "react";

// Use the same publishable key as the main domain
const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || "pk_live_Y2xlcmsuYWphdGgudXMk";

export function ClientClerkProvider({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider 
      publishableKey={publishableKey}
      signInUrl="https://ajath.us/login"
      signUpUrl="https://ajath.us/signup"
    >
      {children}
    </ClerkProvider>
  );
}
