import { HomeClient } from "@views/home";
import { DEFAULT_TAB, isTab } from "@shared/config/tabs";
import { getFriends } from "@entities/friend/model/queries";
import { COMMISSION_INFO } from "@entities/commission";

export const dynamic = "force-dynamic";

// Re-export domain types for any co-located files that historically
// imported them from here (backwards-compat; ideally import from entities directly).
export type { Friend } from "@entities/friend";

type PageProps = {
  searchParams: Promise<{ tab?: string }>;
};

export default async function Page({ searchParams }: PageProps) {
  const [friends, params] = await Promise.all([
    getFriends(),
    searchParams,
  ]);

  const initialTab = isTab(params.tab) ? params.tab : DEFAULT_TAB;

  return (
    <HomeClient
      friends={friends}
      initialTab={initialTab}
      initialOpen={isTab(params.tab) && params.tab !== "main"}
      commissionInfo={COMMISSION_INFO}
    />
  );
}
