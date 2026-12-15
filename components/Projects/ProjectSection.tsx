import {FC} from 'react';
import {ProjectGroup} from '@/mock/projects';
import ProjectCard from './ProjectCard';

type Props = {
  group: ProjectGroup;
};

const ProjectSection: FC<Props> = ({group}) => {
  return (
    <section className="group">
      <h2 className="title">{group.title}</h2>
      <p className="description">{group.description}</p>
      <ul className="grid">
        {group.projects.map(project => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </ul>
      <style jsx>
        {`
          .group {
            margin-top: 3rem;
          }
          .title {
            display: flex;
            align-items: center;
            gap: 1rem;
            color: #fff;
            font-size: 1.5rem;
            font-weight: 700;
            line-height: 1.3;
          }
          .title::after {
            content: '';
            flex: 1;
            height: 1px;
            background-color: #243b4a;
          }
          .description {
            margin-top: 0.5rem;
            line-height: 1.6;
          }
          .grid {
            display: grid;
            grid-template-columns: repeat(
              auto-fill,
              minmax(min(100%, 260px), 1fr)
            );
            gap: 1.5rem;
            margin-top: 1.5rem;
          }
        `}
      </style>
    </section>
  );
};

export default ProjectSection;
