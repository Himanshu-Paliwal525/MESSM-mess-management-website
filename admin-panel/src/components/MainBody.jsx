import { Route, Routes } from "react-router-dom";
import MessInformation from "./MessDetails/MessInformation";
import AddedInfo from "./AddedInfo/AddedInfo";
import Analytics from "./Analytics/Analytics";

const MainBody = () => {
    return (
        <div className="bg-white mr-4 my-4 w-full h-[550px] rounded-xl overflow-auto">
            <Routes>
                <Route path="/mess-info" element={<MessInformation />} />
                <Route path="/added-info" element={<AddedInfo/>} />
                <Route path="/analytics" element={<Analytics/>} />
            </Routes>
        </div>
    );
};

export default MainBody;
