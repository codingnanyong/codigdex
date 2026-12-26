import type { NextConfig } from "next";

const accountLegalFiles = [
  "../docs/kor/TERMS_OF_SERVICE.md", "../docs/eng/TERMS_OF_SERVICE.md",
  "../docs/kor/PRIVACY_POLICY.md", "../docs/eng/PRIVACY_POLICY.md",
];
const developmentNoteFiles = ["../docs/kor/dev-notes/*.md", "../docs/eng/dev-notes/*.md"];

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/": accountLegalFiles,
    "/legal/*": accountLegalFiles,
    "/api/**": accountLegalFiles,
    "/dev-notes": developmentNoteFiles,
    "/api/dev-notes": developmentNoteFiles,
  },
  // The development indicator overlaps the in-game rail at compact viewports.
  // Keep real build/runtime errors visible without adding an interactive HUD.
  devIndicators: false,
  transpilePackages: [
    "@codigdex/game-account",
    "@codigdex/game-cloud",
    "@codigdex/game-assets",
    "@codigdex/game-core",
    "@codigdex/game-content",
    "@codigdex/game-i18n",
    "@codigdex/quiz-content",
  ],
  /* config options here */
  // AGENTS.md is this repo's own agent policy file (see root AGENTS.md /
  // CLAUDE.md) — don't let `next dev`/`next build` append Next.js's
  // generated agent-rules block into it.
  agentRules: false,
  // Same reason: the upgrade reminder would create an untracked web/AGENTS.md,
  // which the feature QA runner reports as a source change.
  experimental: { agentUpgrade: false },
  // Next dev blocks cross-origin requests to dev-only resources (HMR, RSC)
  // by default; 127.0.0.1 counts as cross-origin from localhost.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
