import "./mess.css";
import veg from "../../Images/veg.png";
import nonVeg from "../../Images/non-veg.png";
import call from "../../Images/call.png";
import location from "../../Images/location.png";

const Mess = (props) => {
    const { mess } = props;
    const { name, mob, nonveg, price, address } = mess;
    return (
        <>
            <div className=" hover:bg-neutral-50 hover:shadow-md border rounded-2xl w-72 h-64 pb-4 transition-all duration-300" title={name}>
                <div className="flex text-xl font-bold justify-between items-center mb-2 py-3 border-b px-4">
                    <span className="text-ellipsis overflow-hidden text-nowrap">
                        {name}
                    </span>
                    <img
                        src={nonveg ? nonVeg : veg}
                        alt={nonveg ? "non-veg" : "veg"}
                        className="h-5"
                    />
                </div>
                <div className="px-4 pt-2">
                    Rs. {price}
                    <p className="mess-p">
                        <img src={call} className="h-5" alt="" /> +91 {mob}
                    </p>
                    <p className="mess-p">
                        <img src={location} className="h-5" alt="" />
                        {address}
                    </p>
                </div>
            </div>
        </>
    );
};

export default Mess;
