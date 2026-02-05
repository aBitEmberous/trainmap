import NoSSR from "@/components/noSSR/noSSR";
import Head from "next/head";
import { useIntl } from "react-intl";
import { Map } from "@/components/map";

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
			<Map />
		</>
	);
}

export async function getServerSideProps() {
	return {
		props: {},
	};
}
