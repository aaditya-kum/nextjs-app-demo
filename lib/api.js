import { unstable_rethrow } from "next/navigation";

export function handle(fn) {
  return async (req, ctx) => {
    try {
      return await fn(req, ctx);
    } catch (err) {
      unstable_rethrow(err); // Next.js ke internal errors aage jane do
      console.error(err); // asli error sirf server terminal mein
      return Response.json(
        { error: "Something went wrong. Try again." },
        { status: 500 },
      );
    }
  };
}
