export const instant = false;

export default function Dashboard() {
  return (
    <>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <section className="mt-8 rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
        <h2 className="text-lg font-semibold">No posts yet</h2>
        <p className="mt-2 text-sm text-gray-600">Your posts will show here.</p>
      </section>
    </>
  );
}
