import { ComponentProps, Restyle } from "@/lib/restyler";
import { useIntl } from "react-intl";
import classes from "./layout.module.scss";
import { Footer } from "@violetweb/ui/components/footer/footer";
import { Navbar } from "@violetweb/ui/components/navbar/navbar";
import { ReactNode, useEffect, useState } from "react";
import { Inter, Lexend } from "next/font/google";
import { NavbarInfo } from "@violetweb/ui/components/navbar/navbarInfo/navbarInfo";
import { NavbarMenu } from "@violetweb/ui/components/navbar/navbarMenu/navbarMenu";
import { NavbarItem } from "@violetweb/ui/components/navbar/navbarItem/navbarItem";
import { AccessibilityMenu } from "@violetweb/ui/components/accessibilityMenu/accessibilityMenu";
import { useLayoutContext } from "@violetweb/ui/components/layoutContext/layoutContext";
import { LanguageSwitcher } from "@violetweb/ui/components/languageSwitcher/languageSwitcher";
import { NavbarGroup } from "@violetweb/ui/components/navbar/navbarGroup/navbarGroup";
import { DesktopOnly } from "@violetweb/ui/components/desktopOnly/desktopOnly";
import Head from "next/head";

export interface LayoutProps extends ComponentProps {
	children?: ReactNode;
}

const inter = Inter({});
const lexend = Lexend({});
export function Layout({ restyle, children }: LayoutProps) {
	const styles = Restyle(classes, restyle);
	const { dyslexicFont } = useLayoutContext();

	const [mainFont, setMainFont] = useState(
		dyslexicFont ? lexend.className : inter.className,
	);
	const { formatMessage } = useIntl();

	useEffect(() => {
		dyslexicFont
			? setMainFont(lexend.className)
			: setMainFont(inter.className);
	}, [dyslexicFont]);

	return (
		<div className={mainFont}>
			<Head>
				<meta
									name="viewport"
									content="width=device-width, initial-scale=1, maximum-scale=1"
								/>
			</Head>
			<Navbar restyle={{container: styles.nav}}>
				<NavbarInfo imagesrc="/icons/train.png" restyle={{root: styles.navInfo}}>
					{formatMessage({ id: "global.sitename" })}
				</NavbarInfo>
				<NavbarGroup>
					<NavbarMenu>
					</NavbarMenu>
					<DesktopOnly>
						<LanguageSwitcher />
					</DesktopOnly>
				</NavbarGroup>
			</Navbar>
			<AccessibilityMenu />
			<main>{children}</main>
		</div>
	);
}
