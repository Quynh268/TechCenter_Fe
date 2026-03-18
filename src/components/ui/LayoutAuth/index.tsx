import { Outlet } from "react-router-dom";
import {
  FaLaptopCode,
  FaCloud,
  FaDatabase,
  FaRobot,
  FaMobileAlt,
} from "react-icons/fa";
import { ToastContainer } from "react-toastify";

const bubbles = [
  {
    left: "10%",
    size: 40,
    duration: "20s",
    color: "bg-blue-200",
  },
  {
    left: "25%",
    size: 32,
    duration: "18s",
    color: "bg-purple-200",
  },
  {
    left: "40%",
    size: 56,
    duration: "24s",
    color: "bg-green-200",
  },
  {
    left: "60%",
    size: 48,
    duration: "19s",
    color: "bg-yellow-200",
  },
  {
    left: "80%",
    size: 36,
    duration: "22s",
    color: "bg-pink-200",
  },
];

const LayoutAuth = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-hidden">
      <ToastContainer />

      {/* Bubbles */}
      {bubbles.map((bubble, idx) => (
        <span
          key={idx}
          className={`absolute left-0 rounded-full ${bubble.color} opacity-60`}
          style={{
            left: bubble.left,
            bottom: 0,
            width: bubble.size,
            height: bubble.size,
            animation: `bubble${idx} ${bubble.duration} linear infinite`,
          }}
        />
      ))}
      <FaLaptopCode
        className="absolute left-[8%] top-[12%] text-blue-400 opacity-20 animate-itfloat"
        style={{ fontSize: 44, animationDelay: "0s" }}
      />
      <FaCloud
        className="absolute left-[80%] top-[18%] text-purple-400 opacity-20 animate-itfloat"
        style={{ fontSize: 40, animationDelay: "1.2s" }}
      />
      <FaDatabase
        className="absolute left-[10%] bottom-[18%] text-green-400 opacity-20 animate-itfloat"
        style={{ fontSize: 42, animationDelay: "2.1s" }}
      />
      <FaRobot
        className="absolute left-[85%] bottom-[15%] text-yellow-400 opacity-20 animate-itfloat"
        style={{ fontSize: 38, animationDelay: "0.8s" }}
      />
      <FaMobileAlt
        className="absolute left-[50%] top-[8%] text-pink-400 opacity-20 animate-itfloat"
        style={{ fontSize: 36, animationDelay: "1.7s" }}
      />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md">
        <Outlet />
      </div>
      {/* Custom CSS for bubble & icon float animation */}
      <style>{`
        ${bubbles
          .map(
            (_bubble, idx) => `
          @keyframes bubble${idx} {
            0% {
              transform: translateY(0) translateX(0) scale(1);
              opacity: 0.6;
            }
            30% {
              transform: translateY(-30vh) translateX(${
                (idx % 2 === 0 ? "-" : "") + (10 + idx * 5)
              }px) scale(1.05);
              opacity: 0.7;
            }
            60% {
              transform: translateY(-60vh) translateX(${
                (idx % 2 === 0 ? "" : "-") + (20 + idx * 7)
              }px) scale(1.12);
              opacity: 0.8;
            }
            100% {
              transform: translateY(-100vh) translateX(0) scale(1.08);
              opacity: 0;
            }
          }
        `
          )
          .join("")}
        @keyframes itfloat {
          0% { transform: translateY(0); }
          50% { transform: translateY(-16px); }
          100% { transform: translateY(0); }
        }
        .animate-itfloat {
          animation: itfloat 4.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
export default LayoutAuth;
