import "@/styles/globals.scss";
import type { AppProps } from "next/app";

import EN from "@/i18n/en.json";
import EEN from "@violetweb/ui/i18n/en.json";

import { useRouter } from "next/router";
import { IntlProvider } from "react-intl";
import { Layout } from "@/components/layout/layout";
import { LayoutContextProvider } from "@violetweb/ui/components/layoutContext/layoutContext";
import { ReactNode } from "react";
import { MapContextProvider } from "@/contexts/mapContext";
import { MapLayout } from "@/components/layout/mapLayout/mapLayout";
import NextProgress from "next-progress";

const messageMap: any = {
	en: {
		...EN,
		...EEN,
	},
};

export default function App({ Component, pageProps }: AppProps) {
	const { locale } = useRouter();

	//@ts-ignore
	const getLayout = Component.getLayout ?? ((page: ReactNode) => page);

	return (
		<IntlProvider
			locale={locale || "EN"}
			messages={messageMap[locale || "EN"]}
			onError={(err) => {
				if (err.code === "MISSING_TRANSLATION") {
				console.warn("Missing translation", err.message);
				return;
				}
				throw err;
			}}
		>
			<LayoutContextProvider>
				<MapContextProvider>
					<Layout>
						<MapLayout>
							{getLayout(<Component {...pageProps} />)}
							<NextProgress/>
						</MapLayout>
					</Layout>
				</MapContextProvider>
			</LayoutContextProvider>
		</IntlProvider>
	);
}
