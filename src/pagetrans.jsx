import { useLocation } from "react-router-dom";

function PageTransition({ children }) {
    const { pathname } = useLocation();

    return (
        <div key={pathname} className="route-transition flex-1 w-full">
            {children}
        </div>
    );
}

export default PageTransition;