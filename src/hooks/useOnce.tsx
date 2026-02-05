import { useEffect } from "react";

export function useOnce(func: () => any, deps?: any[]) {
	useEffect(() => {
		let isMounted = true;

		if (!isMounted) return;

		func();

		return () => {
			isMounted = false;
		};
	}, deps || []);
}
