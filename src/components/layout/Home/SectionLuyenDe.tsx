const SectionLuyenDe = () => {
  const features = [
    {
      icon: (
        <svg
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Đa dạng hình thức thi",
      desc: "Tổ chức thi trắc nghiệm, tự luận, luyện đề theo chủ đề, theo lớp học hoặc toàn trường.",
    },
    {
      icon: (
        <svg
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Chấm điểm tự động",
      desc: "Chấm điểm nhanh, chính xác, trả kết quả ngay sau khi nộp bài.",
    },
    {
      icon: (
        <svg
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Phân tích kết quả thông minh",
      desc: "Báo cáo chi tiết theo từng học sinh, lớp học, đề thi, giúp giáo viên và học sinh nhận diện điểm mạnh/yếu.",
    },
  ];

  return (
    <div className="bg-white py-16 md:py-20 px-4 md:px-6">
      <div className="container mx-auto max-w-2.5xl">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-stretch">
          {/* Left content */}
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-blue-900 mb-4 leading-tight">
              Kỳ thi & Luyện đề
            </h2>
            <div className="w-24 h-1 bg-gray-300 rounded mb-6 mt-2 relative">
              <div className="absolute left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-emerald-500 via-blue-600 to-blue-700 rounded"></div>
            </div>
            <p className="text-blue-700 font-medium text-lg mb-8">
              Nền tảng hỗ trợ tổ chức kỳ thi, luyện đề online/offline, chấm điểm
              tự động, phân tích kết quả chi tiết cho học sinh và giáo viên.
            </p>
            <div className="space-y-6 mb-8">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-blue-900 text-lg mb-1">
                      {feature.title}
                    </div>
                    <div className="text-gray-600 text-sm leading-relaxed">
                      {feature.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border-l-4 border-blue-500 rounded-xl px-6 py-4 shadow-sm">
              <div className="font-semibold text-blue-700 text-lg mb-2">
                Luyện đề theo lộ trình cá nhân hóa
              </div>
              <div className="text-blue-600 text-sm leading-relaxed">
                Đề xuất đề luyện tập phù hợp với năng lực, theo dõi tiến bộ qua
                từng lần luyện đề.
              </div>
            </div>
          </div>
          {/* Right card */}
          <div className="flex-1 flex items-center justify-center">
            <div className="bg-gradient-to-br from-orange-50 via-orange-100/50 to-blue-50 rounded-2xl shadow-xl p-8 md:p-10 w-full max-w-xl flex flex-col items-center hover:shadow-2xl transition-shadow duration-300">
              <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-full p-5 mb-6 shadow-lg">
                <svg
                  width="48"
                  height="48"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M7 8h10M7 12h6" />
                </svg>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 text-center">
                Phân tích kết quả kỳ thi
              </h3>
              <p className="text-gray-700 text-center mb-8 text-base leading-relaxed">
                Thống kê điểm số, tỷ lệ hoàn thành, phân tích phổ điểm, so sánh
                kết quả giữa các lớp, các lần thi.
              </p>
              <div className="flex gap-4 w-full">
                <button className="bg-white rounded-xl px-6 py-4 text-center flex-1 shadow-md hover:shadow-lg text-orange-600 font-semibold hover:bg-orange-50 transition-all duration-300">
                  Tổng quan kỳ thi
                </button>
                <button className="bg-white rounded-xl px-6 py-4 text-center flex-1 shadow-md hover:shadow-lg text-blue-600 font-semibold hover:bg-blue-50 transition-all duration-300">
                  Báo cáo chi tiết
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionLuyenDe;
