import React from "react";

const SecurityForm = ({
    securityData,
    securityErrors,
    isSecurityProcessing,
    handleSecurityChange,
    handleSecuritySubmit,
}) => (
    <form
        className="w-full max-w-lg bg-white rounded-lg shadow p-8 flex flex-col gap-6"
        onSubmit={handleSecuritySubmit}
    >
        <div>
            <label className="block text-gray-600 mb-1">Current Password</label>
            <input
                type="password"
                id="current_password"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter current password"
                value={securityData.current_password}
                onChange={handleSecurityChange}
            />
            {securityErrors.current_password && (
                <p className="text-red-500 text-xs mt-1">
                    {securityErrors.current_password}
                </p>
            )}
        </div>
        <div>
            <label className="block text-gray-600 mb-1">New Password</label>
            <input
                type="password"
                id="new_password"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter new password"
                value={securityData.new_password}
                onChange={handleSecurityChange}
            />
            {securityErrors.new_password && (
                <p className="text-red-500 text-xs mt-1">
                    {securityErrors.new_password}
                </p>
            )}
        </div>
        <div>
            <label className="block text-gray-600 mb-1">
                Confirm New Password
            </label>
            <input
                type="password"
                id="confirm_password"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Confirm new password"
                value={securityData.confirm_password}
                onChange={handleSecurityChange}
            />
            {securityErrors.confirm_password && (
                <p className="text-red-500 text-xs mt-1">
                    {securityErrors.confirm_password}
                </p>
            )}
        </div>
        <div className="flex justify-center mt-4">
            <button
                type="submit"
                className="bg-primary hover:bg-primary/70 text-white font-semibold py-2 px-8 rounded-full shadow transition duration-200 cursor-pointer"
                disabled={isSecurityProcessing}
            >
                {isSecurityProcessing ? "Saving..." : "Change Password"}
            </button>
        </div>
    </form>
);

export default SecurityForm;
