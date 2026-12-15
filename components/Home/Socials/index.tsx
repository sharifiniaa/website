import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core';
import {faEnvelope} from '@fortawesome/free-solid-svg-icons';
import {
  faInstagram,
  faLinkedin,
  faTelegram,
  faWhatsapp,
} from '@fortawesome/free-brands-svg-icons';

type SocialLink = {
  label: string;
  href: string;
  icon: IconDefinition;
};

const socialLinks: SocialLink[] = [
  {
    label: 'Email',
    href: 'mailto:hosein.sharifinia@gmail.com',
    icon: faEnvelope,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/hossein.sharifinia',
    icon: faInstagram,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/hossein-sharifinia',
    icon: faLinkedin,
  },
  {
    label: 'Telegram',
    href: 'https://t.me/sharifiniahosein',
    icon: faTelegram,
  },
  {
    label: 'WhatsApp',
    href: 'https://web.whatsapp.com/send?phone=989115538225',
    icon: faWhatsapp,
  },
];

const Socials = () => {
  return (
    <div className="socials">
      {socialLinks.map(({label, href, icon}) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className="text-11 color-light-blue link-icon"
          target={href.startsWith('https') ? '_blank' : undefined}
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon icon={icon} />
        </a>
      ))}
      <style jsx>
        {`
          .socials {
            margin-top: 2rem;
            display: flex;
          }
          .link-icon {
            transition: all ease 250ms;
            margin-left: 20px;
          }
          .link-icon:hover {
            color: #0582ca;
          }

          @media (max-width: 991.98px) {
            .socials {
              flex-wrap: wrap;
            }
          }
          @media (max-width: 359.98px) {
            .socials {
              display: flex;
              justify-content: space-between;
            }
            .link-icon {
              margin-left: 10px;
              transform: scale(0.8);
            }
            .link-icon:first-child {
              margin-left: 0;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Socials;
