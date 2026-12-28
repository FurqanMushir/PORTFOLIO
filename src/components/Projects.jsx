import '../styles/projects.css';
import movieapp from '../assets/movieapp.png';
import ProjectCard from './ProjectCard';
import devtrack from '../assets/devtrack.png';



function Projects(){
    const projectsDetails = [
        {
        name:"Movie App",
        description:"Explore movies, discover details and browse your favourite films through a clean interface.",
        tech:["React","JavaScript","CSS"],
        github:`https://github.com/FurqanMushir/MovieApp`,
        live:`https://luminous-parfait-805df3.netlify.app`,
        img: movieapp,
        },
        {
            name:"DevTrack",
            description:"Explore github user id and browse your favourite repositories.",
            tech:["HTML","CSS","JavaScript"],
            github:`https://github.com/FurqanMushir/DevTrack`,
            live:`https://devtrac-k.netlify.app`,
            img:devtrack
        }
    ];
    return(
        <>
        <h1 className='project-heading' id='projects'>PROJECTS</h1>
        <section className='projects-container'>
         {
            projectsDetails.map((project,idx)=>{
                return <ProjectCard key={idx} project={project} />
            })
         }
        </section>
        </>
    )
}
export default Projects;