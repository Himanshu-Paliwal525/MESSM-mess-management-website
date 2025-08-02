import Navbar from "./components/NavigationBar";
import SideBar from "./components/SideBar";
import MainBody from "./components/MainBody";
import { BrowserRouter } from "react-router-dom";
import { useState } from "react";
import Login from "./components/Login/login";
function App() {
    const [login, setLogin] = useState(false);
    return (
        <BrowserRouter>
            <div className="flex flex-col h-screen bg-neutral-100 font-grotesk">
                <Navbar setLogin={setLogin} />
                {login ? (
                    <Login />
                ) : (
                    <div className="flex mt-[100px]">
                        <SideBar />
                        <MainBody />
                    </div>
                )}
            </div>
        </BrowserRouter>
    );
}

export default App;
