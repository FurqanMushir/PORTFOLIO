
import '../styles/navbar.css';
import {useState} from 'react';
import '../components/Skills';
import '../components/Hero';
import '../components/Projects'
import '../components/About'
import '../components/Projects'

function NavBar(){
    const [menu, setMenu] = useState(false);
    return(
        <div className="nav-bar">
            <div className="name">
                <h2>MD FURQAN MUSHIR ANSARI</h2>
            </div>
            <button onClick={() => setMenu(previous => !previous)} className="menu-btn">≡</button>
            <div className={`section ${menu ? "show-menu" : ""}`}>
                <a href="#hero">Home</a>
                <a href="#projects">Projects</a>
                <a href="#skills">Skills</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
            </div>
        </div>
    )
}
export default NavBar;