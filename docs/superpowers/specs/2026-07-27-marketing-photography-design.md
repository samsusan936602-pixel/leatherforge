# LeatherForge Marketing Photography Design

Date: 2026-07-27  
Status: Approved for implementation  
Scope: Homepage, About, Learn, and Community

## 1. Objective

Replace illustration-like promotional placeholders with locally hosted, licensed photography that makes LeatherForge feel like a real leathercraft brand.

Promotional scenes must be carried by photography rather than SVG or Lucide icons. Functional icons remain appropriate for navigation, controls, ratings, status, and payment branding.

## 2. Approved Direction

- Use real, licensed stock photography rather than AI-generated imagery.
- Source primarily from Pexels and retain a record of the original asset page.
- Use a warm artisan-documentary style: amber or natural workshop light, visible leather texture, working tools, and candid craft activity.
- Favor hands, tools, workbenches, and in-progress leatherwork.
- About and Community may include a small number of naturally photographed people in side profile or active working poses.
- Avoid making a recurring stock-photo subject appear to be a LeatherForge employee or spokesperson.
- Use the complete scene-based approach: homepage Hero, category cards, process steps, About, Learn, and Community all receive photographic promotional visuals.

## 3. Current-State Audit

The repository currently has 164 local WebP files, all of which are product images. There are no local marketing or editorial photographs.

The primary promotional placeholders are:

- `src/components/home/Hero.tsx`: remote Unsplash background plus a prominent hammer icon.
- `src/components/home/FourCategories.tsx`: four gradient cards using Lucide icons and an inline SVG noise texture.
- `src/components/home/ProcessTimeline.tsx`: five Lucide icons used as the main visual for Cut, Punch, Stitch, Finish, and Create.
- `src/app/about/page.tsx`: hammer and value-card icons without brand-story photography.
- `src/app/learn/page.tsx`: plain color header and remote Unsplash article images.
- `src/app/community/page.tsx`: plain color header, remote Unsplash gallery images, and fabricated author and engagement metadata.
- `src/components/home/MakerGallery.tsx`: remote Unsplash gallery images presented as real community submissions with fabricated author names.
- `src/app/layout.tsx`: metadata references `/og-image.jpg`, but that asset does not exist.

The following SVG usage remains allowed:

- Header, navigation, search, cart, account, filters, pagination, and form controls.
- Ratings, shipping, warranty, order, and status indicators.
- The eight payment-brand marks in `PaymentIcons.tsx`.
- Small supporting icons that do not replace promotional photography.

## 4. Visual Architecture

### 4.1 Homepage

#### Hero

- Use one wide, high-resolution photograph of hands actively working leather at a bench.
- Position the action away from the text-safe area.
- Use a directional dark-brown gradient only to preserve copy contrast.
- Remove the circular hammer icon and remote Unsplash background.
- Preserve the existing headline, calls to action, and Framer Motion entrance behavior.

#### Four Categories

Use one subject-specific photograph for each card:

- Starter Kits: an approachable starter workspace or kit in use.
- Precision Tools: a clear workbench arrangement of leatherworking tools.
- Workspace: a wider, organized leathercraft bench or studio.
- Storage: tool rolls, racks, or organizers in a leathercraft setting.

Remove the category Lucide icons and inline SVG noise texture. Keep the title, description, link, hover lift, border, and a bottom readability gradient.

#### Best Sellers

No promotional photography change is required. This section should continue using real product images.

#### Process

Replace the five icon circles with five photographic action crops:

- Cut: knife or cutter working on leather.
- Punch: hole punch or pricking iron in use.
- Stitch: saddle stitching or needle-and-thread detail.
- Finish: beveling, burnishing, or edge finishing.
- Create: a completed handmade leather item at the workbench.

The numbered sequence and connecting timeline remain. On mobile, each step becomes a compact horizontal media card rather than an icon-and-text row.

#### Maker Gallery

- Use locally hosted photography.
- Reuse a curated subset of the Community inspiration collection.
- Change “Real creations from our community” to honest inspiration-oriented language.
- Remove fabricated contributor names.
- Preserve the masonry layout and hover captions.

### 4.2 About

- Replace the hammer-led header with a split or background-image editorial hero featuring a craftsperson working naturally.
- Add a second close-up photograph beside the mission copy, focused on hands, tools, and material texture.
- Keep the three value cards and their small supporting icons; those icons no longer act as the page’s main visual.
- Do not imply that a photographed stock subject is a LeatherForge founder or employee.

### 4.3 Learn

- Add a photographic hero showing a clear, teachable workshop scene.
- Replace every remote article image with a locally hosted photo that matches the article topic.
- Preserve article metadata, grid layout, hover behavior, and lazy loading.
- Do not add article routes or change editorial functionality in this project.

### 4.4 Community

- Add a photographic hero showing natural craft activity, with limited side-profile human presence.
- Replace all remote gallery images with local files.
- Rename the stock-photo collection from a claim of real member submissions to “Maker Inspiration” or equivalent honest copy.
- Remove fabricated author names, like counts, and comment counts.
- Retain title/category captions and the masonry presentation.
- The “Share Your Creation” control may remain visually, but it must not imply completed upload functionality.

## 5. Asset Organization

Create this structure:

```text
public/images/marketing/
├── home/
│   ├── hero-workbench.webp
│   ├── category-starter-kits.webp
│   ├── category-tools.webp
│   ├── category-workspace.webp
│   ├── category-storage.webp
│   ├── process-cut.webp
│   ├── process-punch.webp
│   ├── process-stitch.webp
│   ├── process-finish.webp
│   └── process-create.webp
├── about/
│   ├── hero-artisan.webp
│   └── mission-hands.webp
├── learn/
│   ├── hero-workbench.webp
│   └── article-01.webp ... article-06.webp
└── community/
    ├── hero-makers.webp
    └── inspiration-01.webp ... inspiration-12.webp
```

Create `public/og-image.jpg` at 1200 by 630 pixels for the existing Open Graph and Twitter metadata paths. JPEG is the intentional exception to the WebP rule for broad social-card compatibility.

This produces 32 local WebP marketing assets plus one Open Graph JPEG. The homepage Maker Gallery references the first eight Community inspiration files rather than storing duplicate copies.

Create a typed image catalog in `src/lib/data/marketingImages.ts`. Each entry contains:

- Local `src`.
- Descriptive `alt`.
- Intended placement.
- Focal position for responsive cropping.
- Photographer name.
- Original source page.
- License name.
- Download date.

Also create `docs/assets/marketing-photo-credits.md` as a human-readable source and license record.

## 6. Source and License Rules

Pexels is the preferred source. At implementation time, every selected asset must be checked against the current Pexels asset page and license.

The project must:

- Save the source asset page, photographer, license, and retrieval date.
- Avoid visible third-party trademarks, logos, and watermarks.
- Avoid imagery that implies endorsement by the photographed person.
- Avoid dangerous or incorrect tool usage.
- Avoid using the same identifiable person across multiple pages in a way that creates a fictional brand identity.
- Avoid selling or redistributing the unaltered image as a standalone product.

Reference:

- Pexels license: https://www.pexels.com/legal-pages/license/
- Pexels commercial-use guidance: https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project

## 7. Components and Data Flow

### Shared Components

Create a reusable `EditorialHero` component for About, Learn, and Community. It accepts:

- Eyebrow.
- Title.
- Description.
- Image source and alt text.
- Focal position.
- Optional action.
- Overlay strength.

Homepage Hero remains a dedicated component because its full-screen layout, animation, and calls to action are unique.

### Image Rendering

- Use `next/image`.
- The current `output: 'export'` and `images.unoptimized: true` settings remain.
- Use `fill` with an explicit aspect-ratio or height container for editorial photography.
- Supply accurate `sizes` values.
- Mark the Hero for the currently rendered route as `priority`, because it is the expected LCP image on Homepage, About, Learn, and Community.
- Lazy-load category, process, article, gallery, and secondary-page images.
- Preserve intrinsic space so images do not create cumulative layout shift.
- Use the catalog’s focal position to control `object-position` on desktop and mobile.

### Static Data Flow

All marketing image data is imported at build time:

```text
marketingImages.ts
  -> Hero / FourCategories / ProcessTimeline
  -> EditorialHero
  -> Learn article cards
  -> MakerGallery / Community gallery
```

There are no runtime image APIs or external image requests.

## 8. Responsive and Motion Behavior

- Desktop Hero copy uses a designated text-safe side of the photograph.
- Mobile Hero uses a stronger vertical gradient and a mobile-specific focal position.
- Category cards remain one, two, or four columns according to the existing breakpoints.
- Process is a five-card horizontal timeline on large screens and stacked media cards on smaller screens.
- About may use a split layout on desktop and a stacked layout on mobile.
- Existing Framer Motion entrance and hover behavior remains.
- Do not animate large-image blur, filter, or continuous scale effects.
- Respect the existing reduced-motion behavior if present; do not introduce mandatory image motion.

## 9. Performance Budgets

- Homepage Hero: target at or below 350KB.
- Secondary-page Hero: target at or below 300KB each.
- Category and process images: target at or below 150KB each.
- Gallery and article thumbnails: target at or below 120KB each where visual quality permits.
- Hero source width: approximately 1920 pixels.
- Card and process source widths: 800–1200 pixels according to display size.
- Use WebP quality that preserves leather grain and tool edges without visible banding.
- Only above-the-fold Hero imagery is eagerly loaded.

## 10. Fallback and Error Behavior

Because all assets are local, network failures from third-party image hosts are eliminated.

Every image container must:

- Reserve its final dimensions.
- Use an existing brand-color background as the loading and error fallback.
- Provide meaningful alt text, or empty alt text only when the image is strictly decorative.
- Keep copy readable if the image fails to paint.

No SVG or generated placeholder is substituted when a marketing image is missing. Missing assets must fail the audit and block completion.

## 11. Verification

Add `scraper/verify_marketing_images.py` to check:

- Catalog entries resolve to files.
- Files use the expected format.
- Required dimensions are met.
- Size budgets are respected or explicitly reported.
- MD5 duplicates are identified.
- Alt text is present.
- Source, photographer, license, and download date are recorded.

Extend `scraper/code_audit.py` to check:

- No Unsplash or other remote image URL remains in the scoped components and pages.
- Homepage promotional components do not use Lucide icons as primary visuals.
- Inline SVG noise is removed from the category cards.
- Functional icon and payment-mark allowlists remain valid.
- `/og-image.jpg` exists.

Run:

1. `python scraper/verify_products.py`
2. `python scraper/verify_marketing_images.py`
3. `python scraper/code_audit.py`
4. `node node_modules/next/dist/bin/next build`

Perform browser checks at desktop and mobile widths for:

- Homepage.
- About.
- Learn.
- Community.

Capture before-and-after screenshots and inspect:

- Text contrast.
- Cropping and focal position.
- Lazy loading.
- Layout shift.
- Broken images.
- Hover behavior.
- Reduced-motion behavior.

## 12. Acceptance Criteria

The work is complete when:

- No scoped promotional section uses SVG or a Lucide icon as its primary visual.
- Homepage Hero, four category cards, five process steps, About, Learn, and Community use licensed real photography.
- No scoped image depends on Unsplash, Pexels, or another remote host at runtime.
- All marketing photos have source and license metadata.
- Community and homepage gallery copy does not misrepresent stock photography as member submissions.
- `/og-image.jpg` exists and matches the approved visual direction.
- Image audits, existing product audits, code audit, and the production build pass.
- Desktop and mobile screenshots show readable copy, intentional crops, and no missing promotional imagery.
