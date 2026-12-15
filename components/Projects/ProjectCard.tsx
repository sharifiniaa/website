import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faArrowUpRightFromSquare} from '@fortawesome/free-solid-svg-icons';
import {FC} from 'react';
import {Project} from '@/mock/projects';

type Props = {
  project: Project;
};

const ProjectCard: FC<Props> = ({project}) => {
  const {name, icon, summary, tags, links} = project;

  return (
    <li className="card">
      <div className="head">
        <span className="icon">
          <FontAwesomeIcon icon={icon} />
        </span>
        <h3 className="name">{name}</h3>
      </div>
      <p className="summary">{summary}</p>
      <ul className="tags" aria-label="Type and technologies">
        {tags.map(tag => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
      <ul className="links" aria-label={`${name} links`}>
        {links.map(({label, href}) => (
          <li key={href}>
            <a
              className="link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name}: ${label} (opens in a new tab)`}
            >
              <span className="link-label">{label}</span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" />
            </a>
          </li>
        ))}
      </ul>
      <style jsx>
        {`
          .card {
            display: flex;
            flex-direction: column;
            padding: 1.5rem;
            border: 1px solid #243b4a;
            border-radius: 1rem;
            background-color: rgba(36, 59, 74, 0.35);
            transition: border-color 250ms linear;
          }
          .card:hover {
            border-color: #0582ca;
          }
          .head {
            display: flex;
            align-items: center;
            gap: 1rem;
          }
          .icon {
            display: flex;
            flex: none;
            align-items: center;
            justify-content: center;
            width: 3rem;
            height: 3rem;
            border-radius: 0.75rem;
            background-color: #024a80;
            color: #fff;
            font-size: 1.375rem;
          }
          .name {
            color: #fff;
            font-size: 1.25rem;
            font-weight: 700;
            line-height: 1.3;
          }
          .summary {
            margin-top: 1rem;
            line-height: 1.6;
          }
          .tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin: 1rem 0 1.5rem;
          }
          .tag {
            padding: 0.375rem 0.625rem;
            border: 1px solid #243b4a;
            border-radius: 1rem;
            background-color: #051923;
            font-size: 0.75rem;
          }
          .links {
            display: flex;
            flex-wrap: wrap;
            gap: 1.25rem;
            margin-top: auto;
          }
          .link {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.25rem 0;
            color: #fff;
            font-weight: 700;
            text-decoration: none;
            transition: color 250ms linear;
          }
          .link-label {
            border-bottom: 2px solid #0582ca;
            padding-bottom: 0.25rem;
          }
          .link:hover {
            color: #bfd1df;
          }
        `}
      </style>
    </li>
  );
};

export default ProjectCard;
