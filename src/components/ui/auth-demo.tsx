"use client";

import { AuthComponent } from "@/components/ui/sign-up";



export default function CustomAuthDemo({ onClose }: { onClose?: () => void }) {
  return (
    <AuthComponent 
      brandName="Magic UI" 
      onClose={onClose}
    />
  );
}
