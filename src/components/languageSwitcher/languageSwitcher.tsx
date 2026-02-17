import { ComponentProps, Restyle } from "@violetweb/ui/lib/restyler";
import { useIntl } from "react-intl";
import classes from "./languageSwitcher.module.scss";
import { useRouter } from "next/router";
import { Button } from "@violetweb/ui";
import { useState } from "react";

const localeMap: { [key: string]: string } = {
	nl: "🇳🇱/🇧🇪",
	en: "🇬🇧",
	"be-fr": "🇫🇷/🇧🇪",
	fr: "🇫🇷",
	es: "🇪🇸",
	de: "🇩🇪",
};

export interface LanguageSwitcherProps extends ComponentProps {}

export function LanguageSwitcher({ restyle }: LanguageSwitcherProps) {
	const styles = Restyle(classes, restyle);
	const { formatMessage } = useIntl();
	const { locales, locale, pathname, query, asPath, ...router } = useRouter();

	const [open, setOpen] = useState(false);

	const currentLocale = locale || "en";

	function switchLocale(locale: string) {
		setOpen(false);
		router.push(asPath, asPath, { locale: locale });
	}

	return (
		<div className={styles.root}>
			<Button
				aria-label={formatMessage({ id: "languageSwitcher.label" })}
				onClick={() => setOpen(!open)}
			>
				{localeMap[currentLocale]}
			</Button>
			{open && (
				<div className={styles.menu}>
					{locales?.map((locale) => (
						<Button onClick={() => switchLocale(locale)}>
							{localeMap[locale]}
						</Button>
					))}
				</div>
			)}
		</div>
	);
}
