import Link from 'next/link';
import {FC} from 'react';

type Props = {
  onNavigate: () => void;
};

const menuItems = [
  {href: '/#home', label: 'Home'},
  {href: '/#about-me', label: 'About Me'},
  {href: '/#tech-stack', label: 'Tech Stack'},
  {href: '/portfolio', label: 'Projects'},
  {href: '/#contact', label: 'Contact'},
];

const Menu: FC<Props> = ({onNavigate}) => {
  return (
    <div>
      <ul className="menu d-inline-block">
        {menuItems.map(({href, label}) => (
          <li key={href} className="menu__menu-item">
            <Link href={href} className="menu-item-link" onClick={onNavigate}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <style jsx>
        {`
          .menu {
            list-style: none;
            background-color: transparent;
          }

          .menu__menu-item {
            font-size: 30px;
          }

          .menu :global(.menu-item-link) {
            cursor: pointer;
            color: #fff;
            padding: 5px 0;
            position: relative;
            font-size: 28px;
            line-height: 50px;
            font-weight: 700;
            text-decoration: none;
          }

          .menu :global(.menu-item-link::after) {
            content: '';
            display: block;
            width: 0;
            height: 15px;
            background-color: #0582ca;
            transition: width 0.3s;
            position: absolute;
            bottom: 1px;
            z-index: -1;
          }

          .menu :global(.menu-item-link:hover::after) {
            width: 110%;
          }

          .menu :global(.menu-item-link:focus-visible::after) {
            width: 110%;
          }
        `}
      </style>
    </div>
  );
};

export default Menu;
