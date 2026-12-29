import { allPackages } from "../../../data/packages";
import SiteLayout from "../../../components/SiteLayout";
import PackageDetails from "../../../components/PackageDetails";
import { notFound } from "next/navigation";

export const dynamicParams = false;
export function generateStaticParams() {
  return allPackages.map(({ slug }) => ({ slug }));
}
export default async function PackagePage({ params }) {
  const { slug } = await params;
  const plan = allPackages.find((item) => item.slug === slug);
  if (!plan) notFound();
  return (
    <SiteLayout>
      <PackageDetails plan={plan} />
    </SiteLayout>
  );
}
