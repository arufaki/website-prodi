import Select from "react-select";

const SelectField = ({
    label,
    id,
    value,
    onChange,
    name,
    error,
    options,
    isMulti = false,
    placeholder = "Pilih...",
    defaultValue = null,
    isDisabled = false,
}) => {
    const selectedValue = isMulti
        ? options.filter((option) => value?.includes(option.value))
        : options?.find((option) => option.value === value) || null;

    return (
        <div className="mb-4 w-full">
            {label && (
                <label
                    htmlFor={id}
                    className="block text-gray-700 font-medium mb-1"
                >
                    {label}
                </label>
            )}
            <Select
                id={id}
                name={name}
                value={selectedValue}
                onChange={onChange}
                placeholder={placeholder}
                options={options}
                isMulti={isMulti}
                defaultValue={defaultValue}
                classNamePrefix="react-select"
                className={`text-sm rounded-lg ${
                    error ? "border-red-500" : "border-gray-300"
                }`}
                isDisabled={isDisabled}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    );
};

export default SelectField;
