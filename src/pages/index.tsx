import NoSSR from "@/components/noSSR/noSSR";
import Head from "next/head";
import { useIntl } from "react-intl";
import { Map } from "@/components/map";
import { ReactNode, useEffect } from "react";
import { MapLayout } from "@/components/layout/mapLayout/mapLayout";
import { useMapContext } from "@/contexts/mapContext";
import { useOnce } from "@/hooks/useOnce";

export default function Home() {
	const { formatMessage } = useIntl();

	return (
		<>
			<Head>
				<title>{formatMessage({ id: "seo.home.title" })}</title>
				<meta
					name="description"
					content={formatMessage({ id: "seo.home.description" })}
				/>
				<meta
					name="viewport"
					content="width=device-width, initial-scale=1"
				/>
				<link rel="icon" href="/favicon.ico" />
			</Head>
		</>
	);
}
