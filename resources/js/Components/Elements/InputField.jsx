const InputField = ({
    label,
    type,
    id,
    name,
    value,
    onChange,
    error,
    placeholder,
    disabled,
    className,
    defaultClassName = "mb-4",
}) => {
    return (
        <div className={`${defaultClassName} w-full`}>
            <label
                htmlFor={id}
                className="block text-gray-700 font-medium mb-1"
            >
                {label}
            </label>
            <input
                type={type}
                id={id}
                name={name}
                value={value}
                onChange={onChange}
                disabled={disabled}
                className={`bg-white border ${
                    error ? "border-red-500" : "border-gray-300"
                } text-gray-900 text-sm rounded-lg block w-full p-2.5 focus:ring-0 focus:outline-none ${
                    className || ""
                }`}
                placeholder={placeholder}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    );
};

export default InputField;
