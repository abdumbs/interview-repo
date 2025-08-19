import { FormEvent, useState } from "react";

const FixedForm = () => {
    const [name, setName] = useState<string>("");
    const [error, setError] = useState<string>("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (name.trim().length < 3) {
            setError("Name must be at least 3 characters");
            return;
        }

        if (error) setError("");
        alert(`Submitted: ${ name }`);
    };

    return (
        <form className="space-y-2" onSubmit={ handleSubmit }>
            <label className="block font-medium" htmlFor="name">Name</label>
            <input
                className="border rounded p-2 w-full"
                id="name"
                value={ name }
                type="text"
                aria-describedby={ error ? "name-error" : undefined }
                onChange={ event => setName(event.target.value) }
            />
            { error && <p className="text-red-600 text-sm" id="name-error">{ error }</p> }
            <button className="px-4 py-2 bg-green-600 text-white rounded" type="submit">Submit</button>
        </form>
    );
};

export default FixedForm;
