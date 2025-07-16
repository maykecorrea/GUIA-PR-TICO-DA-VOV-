import { redirect } from 'next/navigation';

export default function HerbPage({ params }: { params: { slug: string } }) {
  // Redirect to the main plantas page without the anchor to prevent auto-scrolling.
  redirect(`/plantas`);
}
