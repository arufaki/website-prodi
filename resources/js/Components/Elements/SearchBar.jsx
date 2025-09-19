import { Search } from "react-feather";

const SearchBar = ({ onSubmit, placeholder, value, onChange }) => {
    return (
        <form
            className="flex items-center md:max-w-fit border border-gray-300 rounded-full overflow-hidden my-5"
            onSubmit={onSubmit}
        >
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="flex-1 px-4 py-2 outline-none border-none placeholder:text-sm"
            />
            <button
                type="submit"
                className="bg-[#2f64ff] text-white px-3 py-3 mx-auto rounded-full hover:opacity-80 text-sm cursor-pointer"
            >
                <Search />
            </button>
        </form>
    );
};

export default SearchBar;
