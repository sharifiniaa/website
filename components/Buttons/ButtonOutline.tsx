import {FC} from 'react';

type Props = {
  href: string;
  title: string;
};

const ButtonOutline: FC<Props> = ({href, title}) => {
  return (
    <a href={href} className="button-outline">
      <span className="button-outline__tag">{title}</span>
      <style jsx>
        {`
          .button-outline {
            display: inline-block;
            padding: 1rem 2rem;
            margin-top: 3rem;
            border: #0582ca 2px solid;
            cursor: pointer;
            transition: all 250ms linear;
            border-radius: 50px;
            text-align: center;
            text-decoration: none;
          }
          .button-outline__tag {
            color: #faefff;
            vertical-align: middle;
          }
          .button-outline:hover {
            background-color: #0582ca;
          }
          .button-outline__tag:hover {
            color: #fff;
          }
        `}
      </style>
    </a>
  );
};

export default ButtonOutline;
