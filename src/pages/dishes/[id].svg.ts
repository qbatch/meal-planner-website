import type { APIRoute } from "astro";
import { dishIds, dishSvg } from "../../illustrations/dishes";

export const getStaticPaths = () => dishIds.map((id) => ({ params: { id } }));

export const GET: APIRoute = ({ params }) =>
  new Response(dishSvg(params.id ?? ""), { headers: { "Content-Type": "image/svg+xml" } });
