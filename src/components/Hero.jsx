import '../styles/hero.css';
import Resume from '../assets/Resume.pdf';
function Hero(){
    return(
        <div className="hero" id='hero'>
            <div className="hero1">
                <p>Hello I'm</p>
                <h1 className='developer'>DEVELOPER</h1>
                <p>I build fast, responsive web apps.</p>
                <div className="resume-pro">
                    <a href="">View Projects</a>
                    <a href={Resume}>Download Resume</a>
                </div>
            </div>
            <div className="hero2"></div>
        </div>
    )
}
export default Hero;