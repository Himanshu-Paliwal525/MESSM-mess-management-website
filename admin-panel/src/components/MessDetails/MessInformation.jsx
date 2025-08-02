import { useState } from "react";
import AddMedia from "./AddMedia";
import BasicInformation from "./BasicInformation";
import ContactInfo from "./ContactInfo";
import Menu from "./Menu";

const MessInformation = () => {
    const [page, setPage] = useState(1);
    const handleSubmit = (e)=>{
        console.log(e);
    }
    const tile = ["Basic Information", "Add Media", "Menu", "Contact Info"];
    return (
        <div className="mx-10 mb-10 overflow-auto">
            <div className="h-10 mb-10 mt-4 flex w-[80%] rounded-br-4xl rounded-tl-4xl rounded-md justify-around">
                {tile.map((head, index) => (
                    <div
                        key={index}
                        className="w-full text-white flex justify-center items-center bg-[teal] rounded-br-4xl rounded-tl-4xl rounded-md"
                        style={{ opacity: page === index + 1 && 0.4 }}
                    >
                        {head}
                    </div>
                ))}
            </div>
            {page === 1 && <BasicInformation />}
            {page === 2 && <AddMedia />}
            {page === 3 && <Menu />}
            {page === 4 && <ContactInfo />}
            <div className="w-2/3 my-10 flex justify-end gap-10">
                {page > 1 && (
                    <button
                        className="bg-[#ff3131] text-white px-7 py-3 rounded-md cursor-pointer"
                        onClick={() =>
                            setPage((prev) => (prev > 1 ? prev - 1 : prev))
                        }
                        type="button"
                    >
                        Back
                    </button>
                )}
                {page !== 4 ? (
                    <button
                        className="bg-[#ff3131] text-white px-7 py-3 rounded-md cursor-pointer"
                        onClick={() =>
                            setPage((prev) => (prev < 4 ? prev + 1 : prev))
                        }
                        type="button"
                    >
                        Next
                    </button>
                ) : (
                    <button
                        className="bg-[#ff3131] text-white px-7 py-3 rounded-md cursor-pointer"
                        onClick={handleSubmit}
                    >
                        Save
                    </button>
                )}
            </div>
        </div>
    );
};

export default MessInformation;
