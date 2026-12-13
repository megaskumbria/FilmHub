import { MovieCatalogToolbar, MovieGrid } from "@/widgets";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { infiniteMediaQueryOptions } from "@/shared/hooks";
import { getAccessToken } from "@/shared/lib/getAccessToken";
import { pageMetadata } from "@/shared/config/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "catalog", "/catalog");
}

export default async function MovieCatalogPage() {
  const token = await getAccessToken();

  const queryClient = new QueryClient();

  await queryClient.prefetchInfiniteQuery(
    infiniteMediaQueryOptions({
      category: "all",
      searchQuery: "",
      selectedGenre: "",
      selectedSort: "",
      selectedYear: "",
      selectedCountry: "",
      token,
    }),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="max-w-410 w-full mx-auto p-4 pt-16">
        <MovieCatalogToolbar />
        <MovieGrid />
      </div>
    </HydrationBoundary>
  );
}
