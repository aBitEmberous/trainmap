import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	reactStrictMode: true,
	i18n: {
		locales: ["en", "nl"],
		defaultLocale: "en",
	},
	sassOptions: {
		includePaths: ["./styles"],
	},
	transpilePackages: ["@violetweb/ui", "react-intl"],
};

export default nextConfig;
