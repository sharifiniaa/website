const IconScroll = () => {
  return (
    <div className="icon-scroll">
      <style jsx>
        {`
          .icon-scroll {
            position: absolute;
            right: -20px;
            width: 38px;
            height: 60px;
            margin-left: 100px;
            bottom: 25px;
            margin-top: -35px;
            box-shadow: inset 0 0 0 3px #0582ca;
            border-radius: 25px;
            transition: right 0.5s;
          }
          .icon-scroll:after {
            content: '';
            position: absolute;
            z-index: -1;
            background-color: #051923;
            width: 58px;
            height: 80px;
            border-radius: 25px;
            transform: translate(-10px, -10px);
            transition: all 0.3s;
          }
          .icon-scroll:before {
            content: '';
            position: absolute;
            width: 8px;
            height: 8px;
            background: #0582ca;
            margin-left: -4px;
            top: 8px;
            border-radius: 4px;
            animation: scroll 1.5s infinite;
            left: 50%;
          }
          @keyframes scroll {
            0% {
              top: 8px;
            }
            40% {
              opacity: 0.6;
            }
            50% {
              opacity: 0.5;
            }
            60% {
              opacity: 0.4;
            }
            80% {
              opacity: 0.2;
            }
            90% {
              opacity: 0.1;
            }
            100% {
              top: 43px;
              opacity: 0;
            }
          }
          @media (max-width: 1200px) {
            .icon-scroll {
              display: none;
            }
          }
        `}
      </style>
    </div>
  );
};

export default IconScroll;
