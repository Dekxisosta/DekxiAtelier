"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutGrid, Lock, LogOut } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import type { Tab } from "@shared/config/tabs";
import { createClient } from "@shared/supabase/client";

/** Admin login, or dashboard + log out once signed in. */
export default function AccountButtons({ onTabChange }: { onTabChange: (tab: Tab) => void }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const supabase = createClient();
    let cancelled = false;
    supabase.auth.getUser().then(({ data }) => {
      if (!cancelled) setUser(data.user);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    await createClient().auth.signOut();
    router.push("/");
    router.refresh();
  }

  if (!user) {
    return (
      <button type="button" className="masthead__icon" onClick={() => onTabChange("admin")} aria-label="Admin login" title="Admin login">
        <Lock size={16} />
      </button>
    );
  }

  return (
    <>
      <button type="button" className="masthead__icon" onClick={() => onTabChange("dashboard")} aria-label="Dashboard" title="Dashboard">
        <LayoutGrid size={16} />
      </button>
      <button type="button" className="masthead__icon" onClick={handleLogout} aria-label="Log out" title="Log out">
        <LogOut size={16} />
      </button>
    </>
  );
}
