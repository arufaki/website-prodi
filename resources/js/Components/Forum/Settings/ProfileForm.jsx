const ProfileForm = ({
    user,
    formData,
    errors,
    isProcessing,
    handleChange,
    handleFileChange,
    handleSubmit,
}) => {
    // Fungsi untuk mendapatkan inisial dari nama
    const getInitials = (name) => {
        if (!name) return "U";
        const words = name.trim().split(" ");
        if (words.length === 1) {
            return words[0].charAt(0).toUpperCase();
        }
        return (
            words[0].charAt(0) + words[words.length - 1].charAt(0)
        ).toUpperCase();
    };

    return (
        <>
            {/* Profile Picture & Name */}
            <div className="flex flex-col items-center mb-8">
                <div className="relative">
                    {user.avatar ? (
                        <img
                            src={user.avatar}
                            alt="Profile"
                            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                        />
                    ) : (
                        <div className="w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-2xl border-4 border-white shadow-md">
                            {getInitials(user.name)}
                        </div>
                    )}
                    <span className="absolute bottom-1 right-1 w-4 h-4 bg-orange-500 border-2 border-white rounded-full"></span>
                </div>
                <h2 className="mt-4 text-2xl font-semibold text-gray-800">
                    {user.name}
                </h2>
                <p className="text-gray-400 text-sm">
                    {user.city}
                    {user.state ? `, ${user.state}` : ""}
                </p>
            </div>
            <form
                className="w-full max-w-2xl bg-white rounded-lg shadow p-8 grid grid-cols-1 md:grid-cols-2 gap-6"
                onSubmit={handleSubmit}
                encType="multipart/form-data"
            >
                <div className="md:col-span-2">
                    <label className="block text-gray-600 mb-1">
                        Profile Picture
                    </label>
                    <input
                        type="file"
                        accept="image/*"
                        id="avatar"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary/70"
                    />
                    {errors.avatar && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.avatar}
                        </p>
                    )}
                </div>
                <div>
                    <label className="block text-gray-600 mb-1">Name</label>
                    <input
                        type="text"
                        id="name"
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    {errors.name && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.name}
                        </p>
                    )}
                </div>
                <div>
                    <label className="block text-gray-600 mb-1">
                        Email Address
                    </label>
                    <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.email}
                        </p>
                    )}
                </div>
                <div>
                    <label className="block text-gray-600 mb-1">
                        Phone Number
                    </label>
                    <input
                        type="text"
                        id="phone"
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                    />
                    {errors.phone && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.phone}
                        </p>
                    )}
                </div>
                <div>
                    <label className="block text-gray-600 mb-1">Location</label>
                    <input
                        type="text"
                        id="address"
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Location"
                        value={formData.address}
                        onChange={handleChange}
                    />
                    {errors.address && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.address}
                        </p>
                    )}
                </div>
                <div>
                    <label className="block text-gray-600 mb-1">City</label>
                    <input
                        type="text"
                        id="city"
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleChange}
                    />
                    {errors.city && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.city}
                        </p>
                    )}
                </div>
                <div>
                    <label className="block text-gray-600 mb-1">State</label>
                    <input
                        type="text"
                        id="state"
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="State"
                        value={formData.state}
                        onChange={handleChange}
                    />
                    {errors.state && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.state}
                        </p>
                    )}
                </div>
                <div>
                    <label className="block text-gray-600 mb-1">
                        Postal Code
                    </label>
                    <input
                        type="text"
                        id="zip"
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Postal Code"
                        value={formData.zip}
                        onChange={handleChange}
                    />
                    {errors.zip && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.zip}
                        </p>
                    )}
                </div>
                <div className="md:col-span-2">
                    <label className="block text-gray-600 mb-1">Bio</label>
                    <textarea
                        id="bio"
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Bio"
                        value={formData.bio}
                        onChange={handleChange}
                        rows={3}
                    />
                    {errors.bio && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.bio}
                        </p>
                    )}
                </div>
                <div className="md:col-span-2 flex justify-center mt-4">
                    <button
                        type="submit"
                        className="bg-primary hover:bg-primary/70 text-white font-semibold py-2 px-8 rounded-full shadow transition duration-200 cursor-pointer"
                        disabled={isProcessing}
                    >
                        {isProcessing ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </>
    );
};
export default ProfileForm;
