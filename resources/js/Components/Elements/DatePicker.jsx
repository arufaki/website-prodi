import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const DatePickerComponent = ({
    id,
    name,
    error,
    onChange,
    value,
    placeholder,
}) => {
    // const [selectedDate, setSelectedDate] = useState(null);

    return (
        <div className="mb-4 w-full max-w-full">
            <DatePicker
                id={id}
                name={name}
                selected={value}
                onChange={onChange}
                dateFormat="dd/MM/yyyy"
                className={`bg-white border ${
                    error ? "border-red-500" : "border-gray-300"
                } text-gray-900 text-sm rounded-lg block w-full p-2.5 focus:ring-0 focus:outline-none`}
                placeholderText={placeholder}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    );
};


export default DatePickerComponent;