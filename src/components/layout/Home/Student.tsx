const Student = () => {
  const students = [
    {
      name: "Nguyễn Minh Anh",
      country: "Việt Nam",
      flag: "https://flagcdn.com/vn.svg",
      rating: 5,
      comment:
        "Khóa học rất bổ ích, thầy cô tận tâm, mình đã tiến bộ rõ rệt sau từng buổi học!",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
    },
    {
      name: "Trần Quốc Bảo",
      country: "Việt Nam",
      flag: "https://flagcdn.com/vn.svg",
      rating: 5,
      comment:
        "Nội dung dễ hiểu, thực hành nhiều, mình rất thích các buổi luyện đề!",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    },
    {
      name: "Lê Thị Hồng",
      country: "Việt Nam",
      flag: "https://flagcdn.com/vn.svg",
      rating: 4.8,
      comment:
        "Giáo viên nhiệt tình, bài giảng sinh động, mình tự tin hơn khi làm bài kiểm tra.",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
    },
    {
      name: "Phạm Văn Nam",
      country: "Việt Nam",
      flag: "https://flagcdn.com/vn.svg",
      rating: 5,
      comment:
        "Học online nhưng tương tác rất tốt, cảm ơn trung tâm và các thầy cô!",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => {
      const isFilled = i < Math.floor(rating);

      return (
        <svg
          key={i}
          width="18"
          height="18"
          fill={isFilled ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          className={isFilled ? "text-amber-400" : "text-gray-300"}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          />
        </svg>
      );
    });
  };

  return (
    <div className="bg-white py-16 md:py-20 px-4 md:px-6">
      <div className="container mx-auto max-w-2.5xl">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-blue-900 mb-4 leading-tight">
            Đánh Giá Của Học Viên
          </h2>
          <div className="w-24 h-1 bg-gray-300 rounded mx-auto mb-4 relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-emerald-500 via-blue-600 to-blue-700 rounded"></div>
          </div>
          <p className="text-blue-700 font-medium text-lg md:text-xl max-w-2xl mx-auto">
            Những phản hồi chân thành từ học viên về trải nghiệm học tập tại nền
            tảng
          </p>
        </div>

        {/* Student Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-6 lg:gap-6">
          {students.map((s, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col items-center border border-gray-100 h-full group"
            >
              <div className="relative mb-4">
                <img
                  src={s.avatar}
                  alt={s.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-blue-100 shadow-lg group-hover:border-blue-300 transition-colors duration-300"
                />
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-md">
                  <img
                    src={s.flag}
                    alt={s.country}
                    className="w-6 h-6 rounded-full"
                  />
                </div>
              </div>

              <h3 className="font-bold text-lg text-gray-900 mb-2 text-center">
                {s.name}
              </h3>

              <div className="flex items-center gap-1 mb-3">
                {renderStars(s.rating)}
                <span className="ml-2 font-semibold text-gray-900">
                  {s.rating}
                </span>
              </div>

              <div className="text-gray-700 text-center text-sm leading-relaxed italic flex-1 flex items-center">
                <p className="relative">
                  <span className="text-3xl text-blue-200 absolute -left-3 -top-2">
                    "
                  </span>
                  <span className="relative z-10">{s.comment}</span>
                  <span className="text-3xl text-blue-200 absolute -right-3 -bottom-2">
                    "
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Student;
