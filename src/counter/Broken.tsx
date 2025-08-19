import { useEffect, useState } from "react";

const BrokenCounter = () => {
    const [count, setCount] = useState(0 as any);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount(count + 1);
        }, 1000);
    }, []);

    return (
        <div>
            <button onClick={ () => setCount(count + 1) }>
                { count }
            </button>
        </div>
    );
};

export default BrokenCounter;
