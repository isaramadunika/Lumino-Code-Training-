export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;

  return (
    <main style={{ padding: 20 }}>
      <h1>Product Page</h1>
      <p>Product ID: {resolvedParams.id}</p>
    </main>
  );
}
