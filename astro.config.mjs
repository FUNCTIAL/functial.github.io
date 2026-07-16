// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: "Roboto Mono",
			cssVariable: "--font-roboto-mono",
			weights: ["100 700"],
		},
		{
			provider: fontProviders.fontsource(),
			name: "Space Grotesk",
			cssVariable: "--font-space-grotesk",
			weights: ["300 700"],
		},
	],
	site: 'https://functial.in.th',
});
