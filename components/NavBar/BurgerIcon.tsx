import {FC} from 'react';

type Props = {
  open: boolean;
  controls: string;
  onToggle: () => void;
};

const BurgerIcon: FC<Props> = ({open, controls, onToggle}) => {
  return (
    <button
      type="button"
      className="burger-icon"
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      aria-controls={controls}
      onClick={onToggle}
    >
      <span className={`burger-nth-child ${open ? 'opened' : ''}`} />
      <span className={`burger-nth-child ${open ? 'opened' : ''}`} />
      <span className={`burger-nth-child ${open ? 'opened' : ''}`} />

      <style jsx>
        {`
          .burger-icon {
            width: 2rem;
            height: 2rem;
            position: fixed;
            top: 15px;
            left: 20px;
            display: flex;
            cursor: pointer;
            justify-content: space-around;
            flex-flow: column nowrap;
            z-index: 20;
            padding: 0;
            border: 0;
            background: none;
          }
          .burger-nth-child {
            border-radius: 10px;
            width: 2rem;
            height: 0.25rem;
            background-color: #faefff;
            transform-origin: 1px;
            transition: all 0.3s linear;
          }
          .burger-nth-child.opened {
            border-radius: 10px;
            width: 2rem;
            height: 0.25rem;
            background-color: #bfd1df;
            transform-origin: 1px;
            transition: all 0.3s linear;
          }

          .burger-nth-child.opened:nth-child(1) {
            transform: rotate(45deg);
          }
          .burger-nth-child.opened:nth-child(2) {
            transform: translateX(100%);
            opacity: 0;
          }
          .burger-nth-child.opened:nth-child(3) {
            transform: rotate(-45deg);
          }

          @media (min-width: 1200px) {
            .burger-icon {
              display: none;
            }
          }
        `}
      </style>
    </button>
  );
};

export default BurgerIcon;
