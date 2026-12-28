

function ProjectCard(props){
    return(
        <div className="project-card">
            <img src={props.project.img} alt="" className="movieImg"/>
            <h2>{props.project.name}</h2>
            <p>{props.project.description}</p>
            <div className="project-skills">
                {
                    props.project.tech.map((tech,idx) => <p key={tech}>{tech}</p>)
                }
            </div>
            <div className="project-demo">
                <a href={props.project.github} target="_blank">Github↗</a>
                <a href={props.project.live} target="_blank">Live Demo↗</a>
            </div>
        </div>
    )
}
export default ProjectCard;