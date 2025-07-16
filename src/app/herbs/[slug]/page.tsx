import { redirect } from 'next/navigation';

export default function HerbPage({ params }: { params: { slug: string } }) {
  // Redirect to the corresponding anchor on the main plantas page
  redirect(`/plantas#${params.slug}`);
}
