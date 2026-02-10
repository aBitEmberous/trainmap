import {
	createContext,
	Dispatch,
	SetStateAction,
	useContext,
	useEffect,
	useState,
	type ReactNode,
} from "react";

interface MapContext {
	showSidebar: boolean;
	setShowSidebar: Dispatch<SetStateAction<boolean>>
}

export const MapContext = createContext<MapContext>({} as MapContext);

interface MapContextProps {
	children?: ReactNode;
}

export const MapContextProvider = ({ children }: MapContextProps) => {
	const [showSidebar, setShowSidebar] = useState(false);

	return (
		<MapContext.Provider value={{ showSidebar, setShowSidebar }}>
			{children}
		</MapContext.Provider>
	);
};

export function useMapContext() {
	return useContext(MapContext);
}
