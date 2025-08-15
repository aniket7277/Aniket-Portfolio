import { ExperienceList } from "./ExperienceList";
export default function Experience() {
  return (
    <>
    <div className="experienceHeader" id="experience">
        <h1>
          <mark>Experience</mark>
        </h1>
      </div>
      <div className="experienceWrapper">
        {ExperienceList.map((experience) => {
          const { key, title, date, description, location } = experience;
          return (
            <div className="experienceCard" key={key}>
              <div className="experienceTitle">
                <div className="title">
                  <h3><span>{title}</span></h3>
                </div>
                <div className="date">
                  <h3><span>{date}</span></h3>
                </div>
              </div>
              <div className="description">
                <span>{description}</span>
              </div>
              <div className="location">
                <h4><span>{location}</span></h4>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
