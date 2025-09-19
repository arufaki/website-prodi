import { CheckCircle } from "react-feather";

const ProfileCard = ({ user }) => {
    return (
        <div className="mb-5 xl:mt-16">
            <div className="p-5 py-6 bg-gray-100 rounded-2xl mr-6">
                <div className="flex flex-row justify-between items-center mb-4">
                    <img
                        src={user.avatar}
                        alt="profile"
                        width={48}
                        className="w-12 h-12 rounded-full object-cover"
                    />
                    <CheckCircle className="text-gray-400" />
                </div>
                <h6 className="font-bold text-base">{user.name}</h6>
            </div>
        </div>
    );
};

export default ProfileCard;
