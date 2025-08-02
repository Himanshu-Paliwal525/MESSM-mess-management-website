const BasicInformation = () => {
    return (
        <>
            <div className="my-5 flex flex-col gap-1">
                <label htmlFor="name">Name</label>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter your mess name"
                    className="outline-0 border-gray-400 border-1 rounded-xl w-96 px-2 py-1 bg-neutral-100"
                />
            </div>
            <div className="my-5 flex-col flex gap-1">
                <label htmlFor="about">Description</label>
                <textarea
                    type="text"
                    name="about"
                    placeholder="Tell us about your mess"
                    rows={10}
                    className="outline-0 border-gray-400 border-1 w-2/3 h-full rounded-xl px-2 py-1 bg-neutral-100"
                />
            </div>
            <div className="my-5 flex-col flex gap-1">
                <label htmlFor="address">Address</label>
                <input
                    type="text"
                    name="address"
                    placeholder="Address Line 1"
                    className="outline-0 border-gray-400 border-1 rounded-xl w-1/2 px-2 py-1 bg-neutral-100"
                />
                <input
                    type="text"
                    name="address"
                    placeholder="Address Line 2"
                    className="outline-0 border-gray-400 border-1 rounded-xl w-1/2 px-2 py-1 bg-neutral-100"
                />
            </div>
        </>
    );
};

export default BasicInformation;
