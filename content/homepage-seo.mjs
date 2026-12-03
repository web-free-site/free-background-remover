/**
 * Single source of truth for homepage SEO guide, FAQ, and JSON-LD.
 * Used by React (Vite) and scripts/inject-homepage-seo.mjs.
 */

export const HOME_H1 =
  "Free Background Remover — Remove Image Backgrounds Online, No Sign-Up";

export const HOME_TITLE =
  "Free Background Remover — Remove Image Backgrounds Online, No Sign-Up";

export const HOME_DESCRIPTION =
  "Remove image backgrounds free in your browser. AI runs locally with BiRefNet (MIT)—photos are not uploaded. Download transparent PNGs, no account required.";

/** Plain-text answers for FAQPage schema (must match visible FAQ answers). */
export const HOME_FAQ = [
  {
    question: "Are my photos uploaded to your servers?",
    answer:
      "No. Background removal runs entirely in your browser using WebAssembly and ONNX. Your image pixels stay on your device; we do not receive them. The site may load the BiRefNet model weights from a CDN on first visit, but that is model data—not your pictures.",
  },
  {
    question: "Which image formats can I use?",
    answer:
      "You can drag and drop, paste, or select JPEG, JPG, PNG, and WebP files. Sample photos on the homepage are optional demos—you can use your own images in those same formats.",
  },
  {
    question: "What do I download after processing?",
    answer:
      "Each processed image downloads as a transparent PNG (filename suffix -no-bg.png). PNG preserves the alpha channel so you can place the cut-out on any background in design tools, slides, or shop listings.",
  },
  {
    question: "Why does the first visit take longer to load?",
    answer:
      "The first time you use the tool, your browser downloads the segmentation model (BiRefNet fp16, about 473 MB). Later visits use the browser cache, so startup is much faster. Optional MODNet on WebGPU uses a separate smaller download when you switch models.",
  },
  {
    question: "Is this background remover free?",
    answer:
      "Yes. There is no sign-up, no watermark on downloads, and no per-image fee. The site is supported by advertising. You should only edit images you have the right to use.",
  },
];

export const HOME_GUIDE_SECTIONS = [
  {
    h2: "What this free background remover does",
    paragraphs: [
      "Free Background Remover is an online tool that deletes the backdrop from a photo and leaves a clean cut-out of the main subject. Segmentation is powered by BiRefNet, an MIT-licensed AI model packaged for the browser through Transformers.js and ONNX Runtime WebAssembly. Unlike cloud APIs that send your file to a remote GPU, this app runs the model on your computer or phone: load a picture, wait for processing, and download a transparent PNG.",
      "Because inference happens locally, the workflow suits private headshots, product shots, and draft designs you are not ready to upload elsewhere. You do not create an account or paste an API key. Open the page, add images, and save results when you are satisfied.",
    ],
  },
  {
    h2: "How to remove a background step by step",
    paragraphs: [],
    h3Steps: {
      title: "Quick workflow",
      steps: [
        "Open this page in a modern browser with JavaScript enabled. Allow the model to finish loading on your first visit (progress appears in the developer console; the drop zone unlocks when the model is ready).",
        "Add one or more images by dragging them onto the drop zone, clicking to pick files, or pasting from the clipboard (Ctrl+V or Cmd+V).",
        "Wait a few seconds per image while BiRefNet builds a mask. A spinner shows on each thumbnail until the cut-out is ready.",
        "Preview the result on the checkerboard pattern, which makes transparent areas obvious.",
        "Download the transparent PNG, or use the edit controls if you need to touch up edges before saving.",
        "Repeat for additional files. You can process several images in one session.",
      ],
    },
  },
  {
    h2: "Popular use cases",
    paragraphs: [],
    h3List: [
      {
        title: "E-commerce and product photos",
        text: "Place catalog items on white, colored, or lifestyle backdrops without reshooting. A consistent transparent PNG helps marketplaces and DIY web shops.",
      },
      {
        title: "Profile pictures and social media",
        text: "Replace busy backgrounds with a solid color or a new scene in any editor. Useful for LinkedIn, Discord, Slack, and forum avatars.",
      },
      {
        title: "Passport, ID, and CV photos",
        text: "Many guidelines ask for a plain background. Remove clutter first, then add the required color in a separate tool. Always check official rules for your country or employer.",
      },
      {
        title: "Stickers, logos, and presentation graphics",
        text: "Extract icons, mascots, or clip-art for slides, documents, and messaging apps. Transparent PNGs layer cleanly in PowerPoint, Google Slides, Canva, and Figma.",
      },
      {
        title: "Marketing and design drafts",
        text: "Test layouts quickly before sending assets to a designer or print vendor. Local processing keeps early concepts on your machine.",
      },
    ],
  },
  {
    h2: "Tips for the cleanest cut-outs",
    paragraphs: [
      "AI matting works best when the subject stands out from the background. Increase contrast if you can: shoot the person or object against a wall that is a different color than hair, fur, or clothing.",
      "Fine hair, glass, and motion blur are hard for any segmenter. If strands look jagged, zoom in and use the built-in editor to refine the mask, or soften the edge in an external editor.",
      "Higher-resolution inputs give sharper edges, but very large files take longer in the browser. Resize huge camera RAW exports to a sensible pixel size before dropping them in.",
      "Avoid heavy JPEG compression around the subject outline; compression artifacts can confuse the mask. PNG or high-quality JPEG sources usually fare better.",
      "If edges look too harsh, add a one- or two-pixel feather in your design tool rather than over-processing in the remover.",
    ],
  },
  {
    h2: "Output format and quality",
    paragraphs: [
      "Downloads are PNG files with an alpha channel (transparency). The app does not export JPEG with transparency or batch ZIP by default—save each PNG individually from the preview card.",
      "Color and lighting of the subject are preserved; only background pixels are made transparent. Re-import the PNG anywhere that supports transparency.",
    ],
  },
  {
    h2: "Privacy and what leaves your device",
    paragraphs: [
      "Your photos are not uploaded for processing. The background-removal model runs in-tab. Standard web analytics and advertising scripts on this page may collect usage data as described in our Privacy page; those services do not receive your image bytes for segmentation.",
      "Model files are fetched from Hugging Face–compatible hosting on first load and cached locally. Clear your browser cache if you need to free disk space.",
    ],
  },
  {
    h2: "Supported browsers and devices",
    paragraphs: [
      "Use an up-to-date Chromium browser (Chrome, Edge, Brave), Firefox, or Safari on desktop. Mobile browsers on iOS and Android work, though large models can be slower on low-memory phones.",
      "BiRefNet uses WebAssembly everywhere. On supported desktops, you may switch to the optional MODNet WebGPU model for potentially faster inference; iOS stays on the default WASM path.",
      "JavaScript must be enabled. Private browsing works, but you may re-download model weights each session depending on browser storage rules.",
    ],
  },
];

export const WEB_APPLICATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Free Background Remover",
  url: "https://free-background-remover.web-free.site/",
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description:
    "In-browser background removal using BiRefNet. Images are not uploaded to a server.",
  browserRequirements: "Requires JavaScript. WebAssembly recommended.",
};

export function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** HTML fragment for static injection into index.html (inside #root). */
export function buildHomepageSeoHtml() {
  const parts = [
    `<section class="homepage-seo-guide" aria-label="How to use this background remover">`,
    `<h1>${escapeHtml(HOME_H1)}</h1>`,
  ];

  for (const section of HOME_GUIDE_SECTIONS) {
    parts.push(`<h2>${escapeHtml(section.h2)}</h2>`);
    for (const p of section.paragraphs) {
      parts.push(`<p>${escapeHtml(p)}</p>`);
    }
    if (section.h3Steps) {
      parts.push(`<h3>${escapeHtml(section.h3Steps.title)}</h3>`);
      parts.push("<ol>");
      for (const step of section.h3Steps.steps) {
        parts.push(`<li>${escapeHtml(step)}</li>`);
      }
      parts.push("</ol>");
    }
    if (section.h3List) {
      for (const item of section.h3List) {
        parts.push(`<h3>${escapeHtml(item.title)}</h3>`);
        parts.push(`<p>${escapeHtml(item.text)}</p>`);
      }
    }
  }

  parts.push(`<section class="homepage-seo-faq" aria-label="Frequently asked questions">`);
  parts.push("<h2>Frequently asked questions</h2>");
  for (const item of HOME_FAQ) {
    parts.push(`<h3>${escapeHtml(item.question)}</h3>`);
    parts.push(`<p>${escapeHtml(item.answer)}</p>`);
  }
  parts.push("</section></section>");

  return parts.join("\n");
}

export const HOMEPAGE_SEO_STYLES = `
.homepage-seo-guide,.homepage-seo-faq{max-width:48rem;margin:2rem auto 0;padding:0 1rem 2rem;font-family:system-ui,sans-serif;color:#374151;line-height:1.65;font-size:1rem}
.homepage-seo-guide h1,.homepage-seo-faq h2,.homepage-seo-guide h2{color:#111827;font-weight:700;margin:1.75rem 0 .75rem;line-height:1.3}
.homepage-seo-guide h1{font-size:1.65rem;margin-top:.5rem}
.homepage-seo-guide h2{font-size:1.35rem}
.homepage-seo-guide h3,.homepage-seo-faq h3{font-size:1.05rem;font-weight:600;color:#1f2937;margin:1.25rem 0 .5rem}
.homepage-seo-guide p,.homepage-seo-faq p{margin:0 0 1rem}
.homepage-seo-guide ol{margin:0 0 1rem 1.25rem;padding:0}
.homepage-seo-guide li{margin-bottom:.5rem}
`;