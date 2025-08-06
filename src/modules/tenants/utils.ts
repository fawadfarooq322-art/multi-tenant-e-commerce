export function getTenantUrl(tenantSlug: string) {
  const isSubdomainRoutingEnabled =
    process.env.NEXT_PUBLIC_ENABLE_SUBDOMAIN_ROUTING === "true";

  // In dev mode or subdomain routing disabled, use normal routing
  if (process.env.NODE_ENV === "development" || !isSubdomainRoutingEnabled) {
    return `${process.env.NEXT_PUBLIC_APP_URL}/tenants/${tenantSlug}`;
  }

  const protocol = "https";

  // In production, use subdomain routing
  return `${protocol}://${tenantSlug}.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`;
}
