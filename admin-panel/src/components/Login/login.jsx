import { useState } from "react";
import { contact, email, messm, password } from "../../assets";
const Login = () => {
    const [signup, setSignup] = useState(false);
    const [mobile, setMobile] = useState(false);
    return (
        <div className="mt-28 flex flex-col h-screen items-center">
            {!signup ? (
                <form
                    action="post"
                    className="bg-white px-8 shadow-[0_0_1px_gray] w-[530px] items-center rounded-xl flex flex-col gap-6 pb-6"
                >
                    <div className="flex items-center justify-center gap-20 w-full mt-4 mb-2">
                        <img src={messm} alt="" className="h-24 my-7" />
                        <span className="font-extrabold font-josefin text-3xl">
                            LOGIN
                        </span>
                    </div>
                    {!mobile ? (
                        <>
                            <div className="flex justify-between w-full">
                                <label
                                    htmlFor="email"
                                    className="px-4 py-2 flex-1 flex justify-between items-center bg-teal-500 rounded-l-xl text-white"
                                >
                                    Email Address
                                    <img
                                        src={email}
                                        alt=""
                                        className="h-5 opacity-50"
                                    />
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="eg., example@email.com"
                                    className="outline-0 bg-neutral-200 px-4 py-2 rounded-r-xl w-72"
                                    title="Enter a valid email address"
                                />
                            </div>
                            <div className="flex flex-col items-end w-full">
                                <div className="flex justify-between w-full">
                                    <label
                                        htmlFor="password"
                                        className="px-4 py-2 flex-1 flex justify-between items-center bg-teal-500 rounded-l-xl text-white"
                                    >
                                        Password
                                        <img
                                            src={password}
                                            alt=""
                                            className="h-5 opacity-50"
                                        />
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="eg., Secure@123"
                                        className="outline-0 bg-neutral-200 px-4 py-2 rounded-r-xl w-72"
                                        title="Enter a secure password with at least 8 characters"
                                    />
                                </div>
                                <span className="mr-4 mt-2 text-gray-600 text-sm cursor-pointer hover:underline hover:text-[#ff1313]">
                                    Forgot Password
                                </span>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="flex justify-between w-full">
                                <label
                                    htmlFor="mob"
                                    className="px-4 py-2 flex-1 flex justify-between items-center bg-teal-500 rounded-l-xl text-white"
                                >
                                    Mobile Number
                                    <img
                                        src={contact}
                                        alt=""
                                        className="h-5 opacity-50"
                                    />
                                </label>
                                <div className="flex w-72 items-center">
                                    <input
                                        type="tel"
                                        name="mob"
                                        placeholder="eg., 9876543210"
                                        className="outline-0 flex-1 w-44 bg-neutral-200 px-4 py-2"
                                        title="Enter a valid 10-digit mobile number"
                                    />
                                    <button className="bg-black cursor-pointer text-white rounded-r-xl w-[74px] px-4 py-2">
                                        Verify
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                    <div className="flex">
                        <span>
                            New here?
                            <span
                                className=" text-[#ff1313] hover:underline cursor-pointer underline mx-2"
                                onClick={() => setSignup((prev) => !prev)}
                            >
                                Sign up
                            </span>
                            {mobile ? "| Log in via email:":"| Log in via mobile:"}
                            <span
                                className=" text-[#ff1313] hover:underline cursor-pointer underline mx-2"
                                onClick={() => setMobile((prev) => !prev)}
                            >
                                Click here
                            </span>
                        </span>
                    </div>
                    <button className="bg-[#ff1313] my-4 mb-2 text-white px-5 py-2 rounded-md w-fit text-center cursor-pointer">
                        Log in
                    </button>
                </form>
            ) : (
                <form
                    action="post"
                    className="bg-white px-8 shadow-[0_0_1px_gray] w-[530px] items-center rounded-xl flex flex-col gap-6 pb-6"
                >
                    <div className="flex items-center justify-center gap-20 mt-4 mb-2">
                        <img src={messm} alt="" className="h-24 my-7" />
                        <span className="font-extrabold font-josefin text-3xl">
                            SIGNUP
                        </span>
                    </div>
                    <div className="flex justify-between w-full">
                        <label
                            htmlFor="name"
                            className="px-4 py-2 flex-1 flex justify-between items-center bg-teal-500 rounded-l-xl text-white"
                        >
                            Full Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter full name"
                            className="outline-0 bg-neutral-200 px-4 py-2 rounded-r-xl w-72"
                        />
                    </div>

                    <div className="flex justify-between w-full">
                        <label
                            htmlFor="email"
                            className="px-4 py-2 flex-1 flex justify-between items-center bg-teal-500 rounded-l-xl text-white"
                        >
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            className="outline-0 bg-neutral-200 px-4 py-2 rounded-r-xl w-72"
                        />
                    </div>
                    <div className="flex justify-between w-full">
                        <label
                            htmlFor="password"
                            className="px-4 py-2 flex-1 flex justify-between items-center bg-teal-500 rounded-l-xl text-white"
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Type your password"
                            className="outline-0 bg-neutral-200 px-4 py-2 rounded-r-xl w-72"
                        />
                    </div>
                    <div className="flex justify-between w-full">
                        <label
                            htmlFor="confirmpassword"
                            className="px-4 py-2 flex-1 flex justify-between items-center bg-teal-500 rounded-l-xl text-white"
                        >
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            name="confirmpassword"
                            placeholder="Retype your password..."
                            className="outline-0 bg-neutral-200 px-4 py-2 rounded-r-xl w-72"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <span>
                            {!signup ? "Don't h" : "Already h"}ave an account ?
                        </span>

                        <span
                            className="text-[#ff1313]  cursor-pointer
                            underline"
                            onClick={() => setSignup((prev) => !prev)}
                        >
                            Log in
                        </span>
                    </div>
                    <button className="bg-[#ff1313] my-4 mb-2 text-white px-5 py-2 rounded-md w-fit text-center ">
                        Signup
                    </button>
                </form>
            )}
        </div>
    );
};

export default Login;
