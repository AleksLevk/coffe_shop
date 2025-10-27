import Button from "../button/Button";
import Nav from "../nav/Nav";
import Title from "../title/title";
import Features from "./features/Features";
import "./Header.css";




function Header() {
    return (
        <div className="header">
            <div className="container">
                <div className="header-top">
                    <img src="images/logo.svg" alt="logo" /> 
                    <Nav />
                </div>
                <div className="header-content">
                    <Title text="New Cafe by" greenText="StarBucks" />
                    <p className="header-text">Have time to buy the most harmonious drinks in the 
                                            new Starbucks coffee and don't forget about the discount!</p>
                    <div className="header-button_box">
                        <Button text="Select a coffee " />
                        <Button text="More" />
                    </div>
                    <div className="header-count_box">
                        <div className="header-count_item">
                            <h2 className="header-count_number">9k <span className="header-count_text__green">+</span></h2>
                            <p className="header-count_text">Premium Users</p>
                        </div>
                        <div className="header-count_item">
                            <h2 className="header-count_number">2k<span className="header-count_text__green">+</span></h2>
                            <p className="header-count_text">Happy Customer</p>
                        </div>
                        <div className="header-count_item">
                            <h2 className="header-count_number">28 <span className="header-count_text__green">+</span></h2>
                            <p className="header-count_text">Awards Winning</p>
                        </div>
                    </div>
                </div>
                <Features />
           </div>
        </div>
    );
}

export default Header;