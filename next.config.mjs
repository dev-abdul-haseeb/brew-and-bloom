import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @type {(phase: string) => import('next').NextConfig} */
export default function config(phase) {
  return {
    output: "export", // fully static HTML per route — fast + crawlable
    trailingSlash: true,
    images: { unoptimized: true },
    reactStrictMode: false,
    // dev and build get separate folders, so running `npm run build`
    // while `npm run dev` is up can't corrupt the dev server's chunks
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  };
}
