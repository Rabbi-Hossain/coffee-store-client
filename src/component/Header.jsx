import { NavLink } from "react-router";
import './Header.css'

const Header = () => {
    return (
        <div>
            <ul>
                <NavLink to='/'>App</NavLink>
                <NavLink to='/addCoffee' className='ml-12'>Add Coffee</NavLink>
            </ul>
        </div>
    );
};

export default Header;