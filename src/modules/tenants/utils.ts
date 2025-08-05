export function getTenantUrl(tenantSlug: string) {
  // In dev mode, use normal routing
  if (process.env.NODE_ENV === "development") {
    return `${process.env.NEXT_PUBLIC_APP_URL}/tenants/${tenantSlug}`;
  }

  const protocol = "https";

  // In production, use subdomain routing
  return `${protocol}://${tenantSlug}.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`;
}
