import { ComponentProps, Restyle } from "@violetweb/ui/lib/restyler";
import NoSSR from "../noSSR/noSSR";
import dynamic from "next/dynamic";
export interface MapProps extends ComponentProps {}

	const LazyMap = dynamic(
		() => import("@/components/map/mapInner").then((v) => v.MapInner),
		{
			ssr: false,
			loading: () => <p>Loading...</p>,
		},
	);

export function Map({ restyle }: MapProps) {

	return (
		<LazyMap />
	);
}
