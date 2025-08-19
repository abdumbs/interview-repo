import { useState } from "react";

const BrokenAccordion = () => {
    const [open, setOpen] = useState<boolean>(false);

    return (
        <div>
            <h3 onClick={ () => setOpen(!open) }>Question 1</h3>
            { open && <p>Answer 1</p> }

            <h3 onClick={ () => setOpen(!open) }>Question 2</h3>
            { open && <p>Answer 2</p> }
        </div>
    );
};

export default BrokenAccordion;
