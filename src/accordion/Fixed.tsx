import { useState } from "react";

const BrokenAccordion = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

    return (
        <div>
            { [1, 2].map(i => (
                <div key={ i }>
                    <h3>
                        <button
                            className="w-full text-left"
                            id={ `accordion-${ i }` }
                            aria-expanded={ openIndex === i }
                            aria-controls={ `panel-${ i }` }
                            onClick={ () => toggle(i) }
                        >
                            Question { i }
                        </button>
                    </h3>
                    { openIndex === i && (
                        <div
                            id={ `panel-${ i }` }
                            role="region"
                            aria-labelledby={ `accordion-${ i }` }
                        >
                            <p>Answer { i }</p>
                        </div>
                    ) }
                </div>
            )) }
        </div>
    );
};

export default BrokenAccordion;
