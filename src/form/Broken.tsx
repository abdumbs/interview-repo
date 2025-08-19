import { useEffect, useState } from "react";

const BrokenForm = () => {
    const [name, setName] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (event: any) => {
        event.preventDefault();
        alert(name);
    };

    useEffect(() => {
        if (name.length < 3) {
            setError("Name too short");
        }
    });

    return (
        <form onSubmit={ handleSubmit }>
            <input
                value={ name }
                placeholder="Name"
                type="text"
                onChange={ event => setName(event.target.value) }
            />
            { error && <span>{ error }</span> }
            <button>Submit</button>
        </form>
    );
};

export default BrokenForm;
