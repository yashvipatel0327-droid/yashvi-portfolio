import { PROFILE_PHOTO_PATH, RESUME_PATH } from './site'

/**
 * Static manifest of files in /public. Reading /public with `fs` at runtime fails on
 * Vercel serverless functions, so every asset is declared here with its real pixel size.
 */

export type ProjectImage = { src: string; width: number; height: number }

/** `web` = full-page desktop screenshots, `mobile` = complete phone screens. */
export type ScreenKind = 'web' | 'mobile'

type ProjectAssets = {
  kind: ScreenKind
  cover: ProjectImage
  gallery: ProjectImage[]
}

const img = (src: string, width: number, height: number): ProjectImage => ({ src, width, height })

const sproutHome = img('/projects/sprout-space/01-home.png', 1440, 3393)

const PROJECT_ASSETS: Record<string, ProjectAssets> = {
  'sprout-space': {
    kind: 'web',
    cover: sproutHome,
    gallery: [
      sproutHome,
      img('/projects/sprout-space/02-all-plants.png', 1440, 2210),
      img('/projects/sprout-space/03-search.png', 1440, 1939),
      img('/projects/sprout-space/04-product-details.png', 1440, 2549),
      img('/projects/sprout-space/05-your-cart.png', 1440, 1711),
      img('/projects/sprout-space/06-checkout.png', 1440, 2517),
    ],
  },
  'pinterest-redesign': {
    kind: 'mobile',
    cover: img('/projects/pinterest-redesign/cover.jpg', 393, 852),
    gallery: [
      img('/projects/pinterest-redesign/01-home-feed.jpg', 393, 852),
      img('/projects/pinterest-redesign/02-search-explore.jpg', 393, 852),
      img('/projects/pinterest-redesign/03-pin-details.jpg', 393, 852),
      img('/projects/pinterest-redesign/04-profile-boards.jpg', 393, 852),
      img('/projects/pinterest-redesign/05-messages.jpg', 393, 852),
      img('/projects/pinterest-redesign/06-create-pin.jpg', 393, 852),
      img('/projects/pinterest-redesign/07-share-moodboard.jpg', 393, 852),
    ],
  },
  tasktrek: {
    kind: 'mobile',
    cover: img('/projects/tasktrek/cover.png', 416, 921),
    gallery: [
      img('/projects/tasktrek/cover.png', 416, 921),
      ...[2, 3, 4, 5, 6, 7, 8, 9].map((n) => img(`/projects/tasktrek/${String(n).padStart(2, '0')}-page.png`, 416, 921)),
      ...[10, 11, 12, 13].map((n) => img(`/projects/tasktrek/${n}-page.png`, 412, 917)),
    ],
  },
}

export function getResumeHref(): string {
  return RESUME_PATH
}

export function getProfilePhoto(): string {
  return PROFILE_PHOTO_PATH
}

export function getProjectAssets(slug: string): ProjectAssets | null {
  return PROJECT_ASSETS[slug] ?? null
}
