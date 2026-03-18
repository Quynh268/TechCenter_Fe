import EducationImg from "../../../assets/img/Education-rafiki.png";
import Navigation from "../../ui/Layout/Header/Navigation";

const features = [
  {
    icon: (
      <span className="bg-blue-100 text-blue-600 rounded-full p-2">
        <svg
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M9 9h6M9 15h6" />
        </svg>
      </span>
    ),
    title: "Kiểm tra Online và Offline dễ dàng, chính xác",
    desc: "Mô phỏng các dạng đề thi mới nhất hiện hành, số hoá nhanh chóng chính xác, đa dạng mẫu phiếu tổ trắc nghiệm",
  },
  {
    icon: (
      <span className="bg-blue-100 text-blue-600 rounded-full p-2">
        <svg
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M8 8h8M8 12h8M8 16h8" />
        </svg>
      </span>
    ),
    title: "Số hoá Ngân hàng câu hỏi nhanh chóng",
    desc: "Số hoá hàng nghìn câu hỏi các định dạng chỉ trong 1 phút. Nhận diện các định dạng đề thi trắc nghiệm, tự luận chính xác",
  },
  {
    icon: (
      <span className="bg-blue-100 text-blue-600 rounded-full p-2">
        <svg
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M4 19V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14" />
          <rect x="8" y="9" width="8" height="6" rx="1" />
        </svg>
      </span>
    ),
    title: "Hệ thống Quản lý học tập thông minh",
    desc: "Quản lý khoá học, tạo bài giảng, giao bài tập, đánh giá, theo dõi tiến độ học tập tất cả trong một (LMS)",
  },
];

const Header = () => {
  return (
    <>
      <Navigation />
      <div className="bg-gradient-to-b from-white via-blue-50/50 to-white min-h-[80vh] flex items-center justify-center py-12 px-4 md:px-6">
        <div className="container mx-auto max-w-[1360px] flex flex-col md:flex-row items-center justify-between gap-12 md:gap-16">
          {/* Left content */}
          <div className="flex-1 max-w-xl">
            {/* Title */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-blue-900 mb-3 leading-tight tracking-tight">
              <span className="relative inline-block">
                <span className="relative inline-block bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-blue-700 to-blue-600">
                  Học dễ hiểu – Dạy tận tâm – Hiệu quả bền vững
                </span>
                <svg
                  viewBox="0 0 560 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute left-0 bottom-0 w-full h-4"
                  style={{ pointerEvents: "none" }}
                >
                  <path
                    d="M3 15C80 7 180 13 280 13C380 13 480 7 557 15"
                    stroke="url(#gradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <defs>
                    <linearGradient
                      id="gradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#059669" />
                      <stop offset="50%" stopColor="#1d4ed8" />
                      <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>
            <p className="text-blue-700 font-medium md:text-lg mb-6">
              Ứng dụng công nghệ AI giúp giáo viên tối ưu giảng dạy, học sinh
              học hiệu quả và kiểm tra chính xác hơn bao giờ hết.
            </p>
            {/* Features */}
            <div className="flex flex-col gap-4 md:gap-5 mb-8">
              {features.map((f, idx) => (
                <div key={idx} className="flex items-start gap-3 md:gap-4">
                  <span className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 bg-blue-100 text-blue-600 rounded-full">
                    {f.icon}
                  </span>
                  <div>
                    <div className="font-semibold text-blue-900 text-base md:text-lg mb-1">
                      {f.title}
                    </div>
                    <div className="text-gray-600 text-sm leading-snug">
                      {f.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Right content */}
          <div className="flex-1 flex items-center justify-center relative max-w-xl w-full mt-8 md:mt-0">
            <div className="relative rounded-2xl shadow-xl ring-1 ring-black/5 bg-white/70 backdrop-blur p-3 md:p-6 flex items-center justify-center min-w-[320px] sm:min-w-[360px] min-h-[260px] sm:min-h-[300px]">
              <img
                src={EducationImg}
                alt="Demo laptop"
                className="rounded-2xl w-full max-w-[640px] lg:max-w-[680px] h-auto object-cover"
              />
              {/* Static speech bubble matching screenshot with animation */}
              <style>{`
              @keyframes float {
                0% { transform: translateY(0); }
                50% { transform: translateY(-16px); }
                100% { transform: translateY(0); }
              }
              .animate-float {
                animation: float 2.5s ease-in-out infinite;
              }
              @keyframes float2 {
                0% { transform: translateY(0); }
                50% { transform: translateY(12px); }
                100% { transform: translateY(0); }
              }
              .animate-float2 {
                animation: float2 2.5s ease-in-out infinite;
                animation-delay: 1.2s;
              }
            `}</style>
              <div className="hidden md:flex absolute top-6 right-[-36px] lg:right-[-56px] z-10 flex-col items-end animate-float">
                <div className="relative">
                  <div className="bg-yellow-400 rounded-lg w-[100px] h-[56px] flex flex-col justify-center px-4 shadow-lg">
                    <div className="h-2 w-3/4 bg-white rounded mb-2" />
                    <div className="h-2 w-2/3 bg-white rounded mb-2" />
                    <div className="h-2 w-1/2 bg-white rounded" />
                  </div>
                  {/* Triangle tail */}
                  <svg
                    className="absolute -bottom-3 right-6"
                    width="24"
                    height="16"
                    viewBox="0 0 24 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <polygon points="0,0 24,0 12,16" fill="#facc15" />
                  </svg>
                </div>
              </div>

              <div className="hidden md:block absolute -left-10 -bottom-10 animate-float2">
                <svg width="120" height="120">
                  <g fill="#d1d5db">
                    {Array.from({ length: 8 }).map((_, i) =>
                      Array.from({ length: 8 }).map((_, j) => (
                        <circle
                          key={i + "-" + j}
                          cx={15 * i}
                          cy={15 * j}
                          r="2.5"
                        />
                      ))
                    )}
                  </g>
                </svg>
              </div>
              <div className="hidden md:block absolute -right-10 top-10 animate-float">
                <svg width="120" height="120">
                  <g fill="#d1d5db">
                    {Array.from({ length: 8 }).map((_, i) =>
                      Array.from({ length: 8 }).map((_, j) => (
                        <circle
                          key={i + "-" + j}
                          cx={15 * i}
                          cy={15 * j}
                          r="2.5"
                        />
                      ))
                    )}
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
