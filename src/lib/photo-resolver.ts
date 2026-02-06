import { access } from "node:fs/promises";
import path from "node:path";

type LocalResolvedPhotos = {
  cover: string | null;
  gallery: string[];
};

const publicRoot = path.join(process.cwd(), "public");

async function publicFileExists(publicPath: string) {
  const absolutePath = path.join(publicRoot, publicPath.replace(/^\//, ""));
  try {
    await access(absolutePath);
    return true;
  } catch {
    return false;
  }
}

export async function resolveLocalPhotos(slug: string): Promise<LocalResolvedPhotos> {
  const cover = `/photos/${slug}/cover.jpg`;
  const galleryCandidates = ["01.jpg", "02.jpg", "03.jpg"].map((name) => `/photos/${slug}/${name}`);

  const hasCover = await publicFileExists(cover);
  const results = await Promise.all(galleryCandidates.map((photo) => publicFileExists(photo)));
  const gallery = galleryCandidates.filter((_, index) => results[index]);

  return {
    cover: hasCover ? cover : null,
    gallery
  };
}
