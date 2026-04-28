import { useEffect } from "react";

const useDevToolsDetect = (callback) => {
    useEffect(() => {
        const checkDevTools = () => {
            const start = performance.now();
            console.log("%c ", "font-size: 50px"); // Logs an empty styled message
            const end = performance.now();

            if (end - start > 100) {
                callback(true);
            } else {
                callback(false);
            }
        };

        const interval = setInterval(checkDevTools, 1000); // Check every second

        return () => clearInterval(interval);
    }, [callback]);
};

export default useDevToolsDetect;