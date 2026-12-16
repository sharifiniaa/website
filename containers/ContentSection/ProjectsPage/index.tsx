import ProjectSection from '@/components/Projects/ProjectSection';
import {projectGroups} from '@/mock/projects';

const ProjectsPage = () => {
  return (
    <div className="projects px-3 px-sm-5">
      <div className="content">
        <h1 className="title color-blue font-weight-700">Projects</h1>
        <p className="intro text-6">
          Websites, web apps and open source tools I have worked on.
        </p>
        {projectGroups.map(group => (
          <ProjectSection key={group.title} group={group} />
        ))}
      </div>
      <style jsx>
        {`
          .projects {
            padding-top: 5rem;
            padding-bottom: 5rem;
          }
          .content {
            max-width: 1300px;
          }
          .title {
            font-size: 3rem;
            line-height: 1.2;
          }
          .intro {
            margin-top: 1rem;
            line-height: 1.6;
          }
        `}
      </style>
    </div>
  );
};

export default ProjectsPage;
