import './SideMenu.css';
import { useState } from 'react';

const SideMenu = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(true);

    const handleToggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const sideMenuClasses = isMenuOpen ? "side-menu open" : "side-menu closed";
    const toggleButtonText = isMenuOpen ? "Stäng meny" : "Öppna meny";

    return(
        <aside className={sideMenuClasses}>
            <button className="menu-toggle-button" onClick={handleToggleMenu}>{toggleButtonText}</button>
           {isMenuOpen && (
                <>
                    <nav>
                        <ul>
                            <li>TEST NEWS</li>
                            <li>TEST NO 2</li>
                        </ul>
                    </nav>
                </>
             )
           }
        </aside>
    )
}

export default SideMenu;