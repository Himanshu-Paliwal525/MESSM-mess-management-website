/* eslint-disable react/prop-types */
import { useState } from "react";
import {
    help,
    logout,
    notification,
    notificationActive,
    report,
} from "../assets";
import messm from "../assets/Mess-m.png";
import profile from "../assets/profile.svg";
const Navbar = ({ setLogin }) => {
    const [active, setActive] = useState(false);
    const [pendingAlerts, setPendingAlerts] = useState(false);
    const [alertCount, setAlertCount] = useState(2);
    return (
        <div className="py-4 px-6 w-full flex fixed items-center justify-between bg-white shadow-[0_0_2px_black] z-50">
            <img
                src={messm}
                alt=""
                className="h-16 cursor-pointer"
                onClick={() => setLogin(false)}
            />
            <div className="flex gap-6 items-center">
                <img
                    src={pendingAlerts ? notification : notificationActive}
                    alt=""
                    className="h-8 cursor-pointer"
                    onClick={() => {
                        setPendingAlerts((prev) => {
                            if (!prev) setAlertCount(0);
                            return !prev;
                        });
                    }}
                />
                {alertCount > 0 && (
                    <div className="absolute bg-red-600 px-1 text-white text-xs rounded-full top-8 right-20 shadow-[0_0_1px_black]">
                        {alertCount}
                    </div>
                )}
                <img
                    src={profile}
                    alt=""
                    className="h-10 cursor-pointer"
                    onClick={() => {
                        setActive((prev) => !prev);
                    }}
                />
            </div>
            {pendingAlerts && (
                <div
                    className="w-72 absolute right-4 top-20 *:py-3 *:px-4 bg-white border border-gray-400 rounded-md flex flex-col [&>*:not(:last-child)]:border-b-gray-400 [&>*:not(:last-child)]:border-b 
"
                >
                    <div>
                        <h1>This is alert 1</h1>
                        <p className="text-sm text-gray-500">
                            This is the small description
                        </p>
                    </div>
                    <div>
                        <h1>This is alert 2</h1>
                        <p className="text-sm text-gray-500">
                            This is the small description
                        </p>
                    </div>
                </div>
            )}
            {active && (
                <div
                    className="w-40 absolute right-4 top-20 *:py-2 *:px-4 bg-neutral-100 border border-gray-400 rounded-xl flex flex-col [&>*:not(:last-child)]:border-b-gray-400 [&>*:not(:last-child)]:border-b 
"
                >
                    <div> Username</div>
                    <div className="flex gap-4">
                        <img src={help} alt="" className="h-6" />
                        Help
                    </div>
                    <div className="flex gap-4 items-center">
                        <img src={report} alt="" className="h-5" />
                        Report
                    </div>
                    <div
                        className="flex gap-4"
                        onClick={() => {
                            setLogin(true);
                            setActive(false);
                        }}
                    >
                        <img src={logout} alt="" className="h-6" />
                        Logout
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;
