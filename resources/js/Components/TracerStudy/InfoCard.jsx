const InfoCard = ({ icon, title, desc }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transform hover:-translate-y-1 transition duration-300 ease-in-out text-center">
        <img src={icon} alt={title} className="w-12 h-12 mx-auto mb-4" />
        <h5 className="font-semibold text-lg mb-2">{title}</h5>
        <p className="text-sm text-gray-600">{desc}</p>
    </div>
);

export default InfoCard;
