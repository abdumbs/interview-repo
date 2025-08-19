import { useEffect, useState } from "react";

export const useWindowSize = () => {
    const [size, setSize] = useState({ width: 0, height: 0 });

    useEffect(() => {
        window.addEventListener("resize", () => {
            setSize({ width: window.innerWidth, height: window.innerHeight });
        });
    });

    return size;
};

const BrokenHook = () => {
    const size = useWindowSize();

    return <p>{ size.width } x { size.height }</p>;
};

export default BrokenHook;
