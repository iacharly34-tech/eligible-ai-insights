import { getContentRouteHead } from "@/lib/seo-route-head";
import { createFileRoute } from "@tanstack/react-router";
import CasClientSanGroup from "@/pages/blog/CasClientSanGroup";

export const Route = createFileRoute("/blog/cas-client-san-group")({
  head: () => getContentRouteHead("/blog/cas-client-san-group"),
  component: CasClientSanGroup,
});
