import scalc from "../../../assets/img/project/scalculator.png";
import { ProjectList } from "./ProjectList";
export default function Project() {
  return (
    <>
      <div className="projectHeader" id="projects">
        <h1>
          <mark>Projects</mark>
        </h1>
      </div>
      <div className="ProjectLists">
        {ProjectList.map((project) => {
          const { key, title, description, image, link } = project;
          return (
              <div className="tabs" key={key}>
                <img src={image} alt="" />
                <span>{description}</span>
                <h1>
                  <a href={link}>{title}</a>
                </h1>
              </div>
          );
        })}
        {/* <div className="tabs">
          <img src={scalc} alt="" />
          <h1>
            <a href="#">Project</a>
          </h1>
        </div> */}
      </div>
    </>
  );
}
