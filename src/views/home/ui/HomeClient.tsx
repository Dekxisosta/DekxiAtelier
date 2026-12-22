"use client";

import { useCallback, useEffect, useState } from "react";
import { Cover, SectionShell } from "@widgets/profile-main";
import { GalleryViewer } from "@widgets/gallery-viewer";
import { CommissionSheet } from "@widgets/commissions-viewer";
import {
  Testimonials,
  TechStack,
  Projects,
  Certificates,
  Affiliations,
} from "@widgets/placeholder-tabs";
import { AdminLogin } from "@features/auth";
import { AdminDashboard } from "@widgets/admin-dashboard";
import { DEFAULT_TAB, isTab, type Tab } from "@shared/config/tabs";
import type { Friend } from "@entities/friend";
import type { CommissionInfo } from "@entities/commission";

type HomeClientProps = {
  friends: Friend[];
  initialTab: Tab;
  /** True when the URL names a tab: open its screen instead of the cover. */
  initialOpen?: boolean;
  commissionInfo: CommissionInfo;
};

/** Titles for the pages that aren't one of the three main sections. */
const TAB_TITLES: Record<Tab, string> = {
  main: "Profile",
  projects: "Projects",
  commissions: "Commissions",
  gallery: "Gallery",
  admin: "Admin",
  dashboard: "Dashboard",
  testimonials: "Testimonials",
  techstack: "Tech stack",
  certificates: "Certificates",
  affiliations: "Affiliations",
};

export default function HomeClient({
  friends,
  initialTab,
  initialOpen = false,
  commissionInfo,
}: HomeClientProps) {
  const [activeTab, setActiveTab] = useState<Tab>(initialTab === "main" ? DEFAULT_TAB : initialTab);
  // the page is either the cover or one tab's full-page screen
  const [screenOpen, setScreenOpen] = useState(initialOpen);

  /** Push a history entry so the browser's back button walks cover <-> screens. */
  const navigate = useCallback((tab: Tab | null) => {
    const url = new URL(window.location.href);
    if (tab) url.searchParams.set("tab", tab);
    else url.searchParams.delete("tab");
    if (url.href !== window.location.href) window.history.pushState(null, "", url);
    window.scrollTo(0, 0);
  }, []);

  const selectTab = useCallback((tab: Tab) => {
    navigate(tab);
    setActiveTab(tab);
    setScreenOpen(true);
  }, [navigate]);

  const goTo = useCallback((tab: Tab | null) => {
    if (tab) return selectTab(tab);
    navigate(null);
    setScreenOpen(false);
  }, [navigate, selectTab]);

  useEffect(() => {
    const onPopState = () => {
      const tab = new URL(window.location.href).searchParams.get("tab");
      const open = isTab(tab) && tab !== "main";
      if (open) setActiveTab(tab);
      setScreenOpen(open);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  if (!screenOpen) {
    return (
      <div className="container-page">
        <Cover friends={friends} onNavigate={goTo} />
      </div>
    );
  }

  return (
    <div className="container-page">
      <SectionShell title={TAB_TITLES[activeTab]} activeTab={activeTab} onNavigate={goTo}>
        {activeTab === "projects"     && <Projects />}
        {activeTab === "commissions"  && <CommissionSheet info={commissionInfo} />}
        {activeTab === "gallery"      && <GalleryViewer />}
        {activeTab === "admin"        && <AdminLogin />}
        {activeTab === "dashboard"    && <AdminDashboard onNavigateTab={selectTab} isActive />}
        {activeTab === "testimonials" && <Testimonials />}
        {activeTab === "techstack"    && <TechStack />}
        {activeTab === "certificates" && <Certificates />}
        {activeTab === "affiliations" && <Affiliations />}
      </SectionShell>
    </div>
  );
}
