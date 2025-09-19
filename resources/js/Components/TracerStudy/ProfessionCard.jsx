const ProfessionCard = ({ title, icon }) => (
    <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center transition hover:scale-105 hover:shadow-lg">
        <img src={icon} alt={title} className="mb-2 w-16 h-16" />
        <p className="font-medium">{title}</p>
    </div>
);

export default ProfessionCard;
