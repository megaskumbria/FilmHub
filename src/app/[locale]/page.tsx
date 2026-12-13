import { infiniteCollectionsFeedQuery } from "@/shared/hooks";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { HomeClient } from "./HomeClient";
import { getAccessToken } from "@/shared/lib/getAccessToken";
import { pageMetadata } from "@/shared/config/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "home");
}

export default async function Home() {
  const token = await getAccessToken();

  const queryClient = new QueryClient();

  await queryClient.prefetchInfiniteQuery(infiniteCollectionsFeedQuery({ token }));

  const dehydratedState = dehydrate(queryClient);

  return (
    <HydrationBoundary state={dehydratedState}>
      <HomeClient />
    </HydrationBoundary>
  );
}
