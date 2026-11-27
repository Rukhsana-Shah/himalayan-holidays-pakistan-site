// GitHub Pages serves a project site from a sub-path (https://<account>.github.io/<repo>/).
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH to "/<repo>"; it is empty for local dev.
// next/link and metadata add it automatically; plain URLs to files in public/ go through asset().

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** URL of a file in public/, e.g. asset('/founder/founder-qr.png') */
export const asset = (path: string) => (BASE_PATH && path.startsWith('/') && !path.startsWith(`${BASE_PATH}/`) ? BASE_PATH + path : path);
