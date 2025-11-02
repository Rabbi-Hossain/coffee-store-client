import { Outlet } from "react-router";
import Header from "../component/Header";

const MainLayout = () => {
    return (
        <div className="w-9/12  mx-auto text-center mt-20">
            <Header></Header>
            <div className="w-9/12  mx-auto">
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default MainLayout;