import "@/styles/globals.scss";
import type { AppProps } from "next/app";

import EN from "@/i18n/en.json";
import EEN from "@violetweb/ui/i18n/en.json";

import { useRouter } from "next/router";
import { IntlProvider } from "react-intl";
import { Layout } from "@/components/layout/layout";
import { LayoutContextProvider } from "@violetweb/ui/components/layoutContext/layoutContext";

const messageMap: any = {
	en: {
		...EN,
		...EEN,
	},
};

export default function App({ Component, pageProps }: AppProps) {
	const { locale } = useRouter();

	return (
		<IntlProvider
			locale={locale || "EN"}
			messages={messageMap[locale || "EN"]}
		>
			<LayoutContextProvider>
				<Layout>
					<Component {...pageProps} />
				</Layout>
			</LayoutContextProvider>
		</IntlProvider>
	);
}
