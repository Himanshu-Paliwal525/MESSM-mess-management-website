import { useState } from "react";
import "../../style.css";
const Menu = () => {
    const [breakfast, setBreakfast] = useState(true);
    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
    ];
    return (
        <div className="flex flex-row-reverse items-start justify-between">
            <button
                type="button"
                className="flex justify-center gap-2"
                onClick={() => setBreakfast((prev) => !prev)}
            >
                <span>Breakfast: </span>
                <div className="flex justify-center w-[50px] relative items-center py-2">
                    <div className="w-6 h-3 border-2 border-gray-500 rounded-lg">
                    </div>
                        <div className={`rounded-full w-5 h-5 absolute transition-all border-2 border-gray-500 duration-500 ease-in-out ${!breakfast ? "translate-x-[-14px] bg-red-600": "translate-x-[14px] bg-green-600"}`}></div>
                </div>
            </button>
            <table className="text-[14px]">
                <thead>
                    <tr>
                        <th>Day</th>
                        <th
                            className={
                                breakfast
                                    ? ""
                                    : "opacity-50 bg-slate-200 cursor-not-allowed"
                            }
                        >
                            BreakFast
                        </th>
                        <th>Lunch</th>
                        <th>Dinner</th>
                    </tr>
                </thead>
                <tbody>
                    {days.map((day, index) => (
                        <tr key={index}>
                            <td>{day}</td>
                            <td
                                className={
                                    breakfast
                                        ? ""
                                        : "cursor-not-allowed opacity-80 bg-slate-100"
                                }
                            >
                                <textarea
                                    type="text"
                                    name={`${day.slice(0, 3)}-bf`}
                                    cols={3}
                                    disabled={!breakfast}
                                    className={
                                        breakfast
                                            ? "resize-none h-12 w-full px-1 text-gray-600 "
                                            : "cursor-not-allowed resize-none h-12 w-full px-1"
                                    }
                                />
                            </td>
                            <td>
                                <textarea
                                    type="text"
                                    cols={3}
                                    name={`${day.slice(0, 3)}-lun`}
                                    className="resize-none h-12 px-1 w-full text-gray-600"
                                />
                            </td>
                            <td>
                                <textarea
                                    type="text"
                                    cols={3}
                                    name={`${day.slice(0, 3)}-din`}
                                    className="resize-none w-full px-1 h-12 text-gray-600"
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Menu;
