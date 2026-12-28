import '../styles/contact.css'
import github from '../assets/github.svg'
import gmail from '../assets/gmail.svg';
import linkedin from '../assets/linkedin.svg'

function Contact(){
    const contact = [
        {
            name:'Github',
            img:github,
            link:`https://github.com/FurqanMushir`
        },
        {
            name:'Email',
            img:gmail,
            link: "mailto:furqanmushir@gmail.com"
        },
        {
            name:'Linkedin',
            img:linkedin,
            link:`https://www.linkedin.com/in/md-furqan-mushir-519879380/`
        }
    ]
    return(
        <div className="contact" id='contact'>
            <h2 className="contact-heading">CONTACT</h2>
            <div className="contacts">
                <div className="email">
                    {
                        contact.map((con)=>
                            <div key={con.name} className='div'>
                                <img src = {con.img} alt={con.name} className='img' />
                                <a href={con.link} className='links' target='_blank'>{con.name}</a>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    )
}
export default Contact;