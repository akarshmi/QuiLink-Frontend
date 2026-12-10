import { redirect } from "next/navigation";
import DoneResult from "@/components/done-result";

export const metadata = {
  title: "lynk — done",
};

export default async function DonePage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string | string[] }>;
}) {
  const { code } = await searchParams;
  if (typeof code !== "string" || !code.trim()) redirect("/");

  return <DoneResult key={code} code={code} />;
}
