import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { PanelShell } from "@/components/panel/panel-shell";
import { isSignedIn } from "@/lib/auth/session";
import { getMediaStatus } from "@/lib/storage";
import { getStoreStatus } from "@/lib/store";

/** Panelin tüm korumalı sayfaları bu katmandan geçer. */
export default async function ProtectedPanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  if (!(await isSignedIn())) redirect("/panel/giris");

  const store = getStoreStatus();
  const media = getMediaStatus();
  const warning = [store.message, media.message].filter(Boolean).join(" ") || null;

  return (
    <PanelShell storeLabel={store.label} storeWarning={warning}>
      {children}
    </PanelShell>
  );
}
