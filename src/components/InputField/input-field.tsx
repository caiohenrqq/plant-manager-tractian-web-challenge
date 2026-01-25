type InputFieldProps = {
    id: string;
    name: string;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
};

export const InputField = ({
    id,
    name,
    placeholder,
    value,
    onChange,
}: InputFieldProps) => {
    return (
        <fieldset
            className="flex w-full flex-col gap-2 sm:w-auto"
            data-cid="input-field"
        >
            <div className="group relative w-full">
                <input
                    id={id}
                    name={name}
                    placeholder={placeholder}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    className="form-input"
                />
            </div>
        </fieldset>
    );
};
