import { CheckCircle } from "react-feather";

const BenefitItem = ({ title, desc }) => (
    <li className="flex items-start gap-4">
        <CheckCircle className="text-green-600 mt-1 w-8" />
        <div>
            <h4 className="font-semibold text-lg">{title}</h4>
            <p className="text-sm text-gray-600">{desc}</p>
        </div>
    </li>
);
export default BenefitItem;
