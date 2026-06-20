import { createFileRoute } from "@tanstack/react-router";
import { Sidebar } from "@/components/brand/Sidebar";
import { Hero } from "@/components/brand/Hero";
import {
  BrandStory,
  Mission,
  BrandVoice,
  PhotographyGuidelines,
} from "@/components/brand/SectionsFoundation";
import {
  LogoSystem,
  ColorSystem,
  Typography,
  Iconography,
} from "@/components/brand/SectionsIdentity";
import { UISystem, BrandMotion } from "@/components/brand/SectionsSystem";
import {
  VehicleBranding,
  Uniforms,
  MerchandiseConfigurator,
  Stationery,
  SocialTemplates,
  Mockups,
  DownloadAssets,
} from "@/components/brand/SectionsApplications";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LYNK — Brand Guidelines Portal" },
      {
        name: "description",
        content:
          "The official LYNK delivery brand book: logo system, color, typography, UI kit, vehicle branding, uniforms, stationery and downloadable assets.",
      },
      { property: "og:title", content: "LYNK — Brand Guidelines Portal" },
      {
        property: "og:description",
        content: "Everything you need to represent the LYNK delivery brand.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Hero />
        <BrandStory />
        <Mission />
        <BrandVoice />
        <PhotographyGuidelines />
        <LogoSystem />
        <ColorSystem />
        <Typography />
        <Iconography />
        <UISystem />
        <BrandMotion />
        <VehicleBranding />
        <Uniforms />
        <MerchandiseConfigurator />
        <Stationery />
        <SocialTemplates />
        <Mockups />
        <DownloadAssets />
      </main>
    </div>
  );
}
