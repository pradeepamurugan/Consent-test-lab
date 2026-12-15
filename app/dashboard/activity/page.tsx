import ActivityLog from "@/components/ActivityLog";

export default async function Page({ searchParams }: { searchParams: Promise<{ session?: string }> }) {
  const { session } = await searchParams;
  return <ActivityLog initialSession={session ?? ""} />;
}
