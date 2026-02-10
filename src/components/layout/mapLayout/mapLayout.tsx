import { ComponentProps, Restyle } from "@violetweb/ui/lib/restyler";
import classes from "./mapLayout.module.scss";
import { Map } from "@/components/map";
import { ReactNode } from "react";
import { MapContextProvider, useMapContext } from "@/contexts/mapContext";
import { useRouter } from "next/router";
import { Button } from "@violetweb/ui";
import Icon from "@violetweb/ui/components/icon/icon";
import Link from "next/link";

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
			{router.pathname != "/" && 
			<div className={styles.sidebar}>
				<div className={styles.sidebarContent}>
					<Link className={styles.sidebarClose} href={"/"}><Icon name="bx-x"/></Link>
					{children}
				</div>
			</div>}
		</div>
	);
}
