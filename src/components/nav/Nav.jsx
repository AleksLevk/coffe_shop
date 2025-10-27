 import './Nav.css' 

function Nav() {
    return (
        <nav>
            <ul className="nav-links">
                <li className="nav-item"><a href="#home">Home</a></li>
                <li className="nav-item"><a href="#select">Select</a></li>
                <li className="nav-item"><a href="#shop">Shop</a></li>
            </ul>
        </nav>
    );
}

export default Nav;