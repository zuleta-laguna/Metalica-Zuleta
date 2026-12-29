import MesaConEstante from "../assets/Modelo de mesa 1.png";
import ConsolaDorada from "../assets/Mesa1X1.jpeg";

export default function CardProjects() {
  const projects = [
    {
      title: "Mesa con estante",
      image: MesaConEstante,
      label: "Mesa con estante",
      description: "Estructura negra y superficie de madera.",
    },
    {
      title: "ConsolaDorada",
      image: ConsolaDorada,
      label: "Mesa de Lujo Dorada",
      description: "Estructura geométrica y cubierta blanca.",
    },
  ];

  return (
    <div className="cardSections">
      <div className="aling-card">
        {projects.map((project) => (
          <article className="project" key={project.title}>
            <img
              className="img-projects"
              src={project.image}
              alt={project.title}
            />
            <div className="project-caption">
              <div>
                <h3>{project.label}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
