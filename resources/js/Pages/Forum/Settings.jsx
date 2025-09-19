import React, { useState } from "react";
import { router } from "@inertiajs/react";
import ProfileForm from "../../Components/Forum/Settings/ProfileForm";
import SecurityForm from "../../Components/Forum/Settings/SecurityForm";

const Settings = ({ user }) => {
    const [activeTab, setActiveTab] = useState("profile");
    // Profile form state
    const [formData, setFormData] = useState({
        id: user.id,
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        city: user.city || "",
        state: user.state || "",
        zip: user.zip || "",
        bio: user.bio || "",
        avatar: "",
    });

    const [errors, setErrors] = useState({});
    const [isProcessing, setIsProcessing] = useState(false);

    // Security form state
    const [securityData, setSecurityData] = useState({
        current_password: "",
        new_password: "",
        confirm_password: "",
    });
    const [securityErrors, setSecurityErrors] = useState({});
    const [isSecurityProcessing, setIsSecurityProcessing] = useState(false);

    // Profile handlers
    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
        setErrors((prev) => ({ ...prev, [id]: "" }));
    };
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setFormData((prev) => ({ ...prev, avatar: file }));
        setErrors((prev) => ({ ...prev, avatar: "" }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsProcessing(true);
        let newErrors = {};
        if (!formData.name) newErrors.name = "Nama wajib diisi!";
        if (!formData.email) newErrors.email = "Email wajib diisi!";
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) {
            setIsProcessing(false);
            return;
        }
        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            if (key === "avatar" && value instanceof File) {
                data.append(key, value);
            } else if (key !== "avatar") {
                data.append(key, value);
            }
        });
        if (formData.avatar instanceof File) {
            data.append("avatar", formData.avatar);
        }
        data.append("_method", "PUT");
        router.post(`/forum/settings/${formData.id}`, data, {
            forceFormData: true,
            onError: (err) => {
                setErrors(err);
            },
            onFinish: () => setIsProcessing(false),
        });
    };

    // Security handlers
    const handleSecurityChange = (e) => {
        const { id, value } = e.target;
        setSecurityData((prev) => ({ ...prev, [id]: value }));
        setSecurityErrors((prev) => ({ ...prev, [id]: "" }));
    };
    const handleSecuritySubmit = (e) => {
        e.preventDefault();
        setIsSecurityProcessing(true);
        let newErrors = {};
        if (!securityData.current_password)
            newErrors.current_password = "Password lama wajib diisi!";
        if (!securityData.new_password)
            newErrors.new_password = "Password baru wajib diisi!";
        if (securityData.new_password !== securityData.confirm_password)
            newErrors.confirm_password = "Konfirmasi password tidak sama!";
        setSecurityErrors(newErrors);
        if (Object.keys(newErrors).length > 0) {
            setIsSecurityProcessing(false);
            return;
        }
        router.post(
            `/forum/settings/${formData.id}/change-password`,
            securityData,
            {
                onError: (err) => {
                    setSecurityErrors(err);
                },
                onFinish: () => setIsSecurityProcessing(false),
            }
        );
    };

    return (
        <div className="flex flex-col items-center min-h-screen bg-white py-2 px-2">
            {/* Tabs */}
            <div className="flex gap-2 mb-8">
                <button
                    className={`px-6 py-2 rounded-t-lg font-semibold border-b-2 transition-all cursor-pointer ${
                        activeTab === "profile"
                            ? "border-primary text-primary bg-gray-100"
                            : "border-transparent text-gray-500"
                    }`}
                    onClick={() => setActiveTab("profile")}
                >
                    Profile
                </button>
                <button
                    className={`px-6 py-2 rounded-t-lg font-semibold border-b-2 transition-all cursor-pointer ${
                        activeTab === "security"
                            ? "border-primary text-primary bg-gray-100"
                            : "border-transparent text-gray-500"
                    }`}
                    onClick={() => setActiveTab("security")}
                >
                    Security
                </button>
            </div>

            {/* Tab Content */}
            {activeTab === "profile" && (
                <ProfileForm
                    user={user}
                    formData={formData}
                    errors={errors}
                    isProcessing={isProcessing}
                    handleChange={handleChange}
                    handleFileChange={handleFileChange}
                    handleSubmit={handleSubmit}
                />
            )}
            {activeTab === "security" && (
                <SecurityForm
                    securityData={securityData}
                    securityErrors={securityErrors}
                    isSecurityProcessing={isSecurityProcessing}
                    handleSecurityChange={handleSecurityChange}
                    handleSecuritySubmit={handleSecuritySubmit}
                />
            )}
        </div>
    );
};

export default Settings;
