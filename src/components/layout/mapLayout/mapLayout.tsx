import { ComponentProps, Restyle } from "@violetweb/ui/lib/restyler";
import classes from "./mapLayout.module.scss";
import { Map } from "@/components/map";
import { ReactNode } from "react";
import { MapContextProvider, useMapContext } from "@/contexts/mapContext";
import { useRouter } from "next/router";

export interface MapLayoutProps extends ComponentProps {
	children: ReactNode;
}

export function MapLayout({ restyle,children }: MapLayoutProps) {
	const styles = Restyle(classes, restyle);
	const {showSidebar} = useMapContext();
	const router = useRouter();

	if(router.pathname != "/" && !router.pathname.startsWith("/train/")) {
		return <>{children}</>
	}

	return (
		<div className={styles.root}>
			<Map />
			{router.pathname != "/" && <div className={styles.sidebar}>{children}</div>}
		</div>
	);
}
