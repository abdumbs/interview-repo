import { useEffect, useState } from "react";

const FixedCounter = () => {
    const [count, setCount] = useState<number>(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount(prev => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div>
            <button
                className="px-4 py-2 bg-blue-600 text-white rounded"
                aria-label="Increment counter"
                onClick={ () => setCount(prev => prev + 1) }
            >
                { count }
            </button>
        </div>
    );
};

export default FixedCounter;
