import { NavLink } from "react-router-dom";
const SideBar = () => {
    return (
        <ul className="w-60 flex flex-col py-10 px-1 bg-white mx-4 my-4 rounded-xl">
            <NavLink
                to="/mess-info"
                className={({ isActive }) =>
                    `${
                        isActive ? "text-indigo-500 bg-neutral-100" : "hover:text-indigo-500"
                    } my-1 py-2 px-4 rounded-md cursor-pointer`
                }
            >
                Mess Details
            </NavLink>
            <NavLink
                to="/added-info"
                className={({ isActive }) =>
                    `${
                        isActive ? "text-indigo-500 bg-neutral-100" : "hover:text-indigo-500"
                    } my-1 py-2 px-4 rounded-md cursor-pointer`
                }
            >
                Added Information
            </NavLink>
            <NavLink
                to="/analytics"
                className={({ isActive }) =>
                    `${
                        isActive ? "text-indigo-500 bg-neutral-100" : "hover:text-indigo-500"
                    } my-1 py-2 px-4 rounded-md cursor-pointer`
                }
            >
                Analytics
            </NavLink>
        </ul>
    );
};

export default SideBar;
