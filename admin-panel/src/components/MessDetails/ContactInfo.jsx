const ContactInfo = () => {
    return (
        <div className="flex flex-col gap-10">
            <div className="flex items-center gap-10">
                <label htmlFor="contact">Contact No</label>
                <input
                    type="tel"
                    name="contact"
                    className="outline-0 border-gray-400 border-1 rounded-lg w-44 text-sm px-2 py-1 bg-neutral-100"
                    placeholder="+91"
                />
            </div>
            <div className="flex items-center gap-10">
                <label htmlFor="price">Price:</label>
                <span>
                    <input
                        type="text"
                        name="price"
                        className="outline-0 border-gray-400 border-1 rounded-lg w-44 text-sm px-2 py-1 bg-neutral-100"
                        placeholder="Enter Price"
                    />
                </span>
                <span className="text-gray-500 text-sm">
                    {" "}
                    Enter the price in ₹ only
                </span>
            </div>
            <div className="flex flex-col gap-4">
                <h1>Type of food served: </h1>
                <div className="flex gap-10 ml-4 text-gray-700">
                    <div className="flex gap-2 items-center">
                        <label htmlFor="veg">Vegetarian </label>
                        <input type="checkbox" name="veg" className="" />
                    </div>
                    <div className="flex gap-2 items-center">
                        <label htmlFor="nonveg">Non-Vegetarian </label>
                        <input type="checkbox" name="nonveg" />
                    </div>
                    <div className="flex gap-2 items-center">
                        <label htmlFor="egg">Eggetarian </label>
                        <input type="checkbox" name="egg" />
                    </div>
                    <div className="flex gap-2 items-center">
                        <label htmlFor="jain">Jain Food</label>
                        <input type="checkbox" name="jain" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactInfo;
