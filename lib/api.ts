import { unstable_rethrow } from "next/navigation";
import type { NextRequest } from "next/server";

type RouteContext = { params: Promise<object> };
type RouteHandler = (
  req: NextRequest,
  ctx: RouteContext,
) => Response | Promise<Response>;

export function handle(fn: RouteHandler) {
  return async (req: NextRequest, ctx: RouteContext): Promise<Response> => {
    try {
      return await fn(req, ctx);
    } catch (error: unknown) {
      unstable_rethrow(error);
      console.error(error);
      return Response.json(
        { error: "Something went wrong. Try again." },
        { status: 500 },
      );
    }
  };
}
