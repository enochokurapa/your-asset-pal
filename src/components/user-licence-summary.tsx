import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Card } from "@/components/ui/card";

type LicenceInfo = { valid: boolean; base: number | null; extra: number; total: number | null; baseExpires?: string | null };

/** Licences are administrative user information, never dashboard KPIs. */
export function UserLicenceSummary() {
  const { session, isTenantAdmin, isSaasAdmin } = useAuth();
  const [info, setInfo] = useState<LicenceInfo | null>(null);
  const [error, setError] = useState("");
  const token = session?.access_token;
  useEffect(() => {
    setInfo(null);
    setError("");
    if (!isTenantAdmin || isSaasAdmin || !token) return;
    const controller = new AbortController();
    fetch("/api/customer/capacity", {
      headers: { Authorization: `Bearer ${token}` },
      credentials: "same-origin", cache: "no-store", signal: controller.signal,
    }).then(async response => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Licence details unavailable");
      if (!controller.signal.aborted) setInfo(data);
    }).catch(e => { if (!controller.signal.aborted) setError(e.message); });
    return () => controller.abort();
  }, [token, isTenantAdmin, isSaasAdmin]);
  if (!isTenantAdmin || isSaasAdmin) return null;
  if (!info) return error ? <Card className="p-4 text-sm" role="alert">{error}</Card> : null;
  const expiry = info.baseExpires
    ? new Date(info.baseExpires).toLocaleDateString("en-GB", { timeZone: "Africa/Kampala", day: "numeric", month: "short", year: "numeric" })
    : "No fixed expiry";
  return <Card className="space-y-3 p-4">
    <div className="flex items-center justify-between gap-2">
      <h2 className="font-semibold">User licences</h2>
      <span className="text-sm text-muted-foreground">{info.valid ? "Active" : "Subscription inactive"}</span>
    </div>
    <div className="grid grid-cols-3 gap-3">
      {([["Package", info.base], ["Additional", info.extra], ["Total", info.total]] as const).map(([label, value]) =>
        <div key={label} className="rounded-lg border p-3">
          <div className="text-xs text-muted-foreground">{label}</div>
          <div className="text-xl font-semibold">{value ?? "Unlimited"}</div>
        </div>)}
    </div>
    <div className="text-sm">Package expiry: {expiry}</div>
  </Card>;
}
