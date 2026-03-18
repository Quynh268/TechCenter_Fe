const Teacher = () => {
  return (
    <div className="bg-gradient-to-b from-white via-blue-50/30 to-white py-16 md:py-20 px-4 md:px-6">
      <div className="container mx-auto max-w-2.5xl">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-blue-900 mb-4 leading-tight">
            Đội Ngũ Giáo Viên Của Chúng Tôi
          </h2>
          <div className="w-24 h-1 bg-gray-300 rounded mx-auto mb-4 relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-emerald-500 via-blue-600 to-blue-700 rounded"></div>
          </div>
          <p className="text-blue-700 font-medium text-lg md:text-xl max-w-2xl mx-auto">
            Những người dẫn đường tận tâm vì sự thành công của học sinh
          </p>
        </div>

        {/* Teacher Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-6 lg:gap-6">
          {[
            {
              name: "Benard Santoso",
              img: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=400&h=400&facepad=2",
              bg: "bg-yellow-300",
              rating: 5.0,
              reviews: 6066,
              exp: 3,
              skills: "Child Engagement, HTML-CSS, JAVASCRIPT, PYTHON",
              country: "Indonesia",
              flag: "https://flagcdn.com/id.svg",
              desc: "Đam mê và chú trọng chi tiết, có nền tảng lập trình và giảng dạy vững chắc.",
            },
            {
              name: "Jaya Kapoor",
              img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&w=400&h=400&facepad=2",
              bg: "bg-green-300",
              rating: 5.0,
              reviews: 1253,
              exp: 22,
              skills: "Child Engagement, FINANCE-BASIC, FINANCE-ADVANCED",
              country: "India",
              flag: "https://flagcdn.com/in.svg",
              desc: "Giáo viên với 22 năm kinh nghiệm giảng dạy, cố vấn và quản lý giáo viên.",
            },
            {
              name: "Ola Abo",
              img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=facearea&w=400&h=400&facepad=2",
              bg: "bg-orange-300",
              rating: 5.0,
              reviews: 1122,
              exp: 4,
              skills: "Child Engagement, FINANCE-BASIC",
              country: "Egypt",
              flag: "https://flagcdn.com/eg.svg",
              desc: "Giáo viên tiếng Anh, toán học và quản lý tài chính cho trẻ em.",
            },
            {
              name: "Herrick Madison",
              img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=facearea&w=400&h=400&facepad=2",
              bg: "bg-purple-200",
              rating: 5.0,
              reviews: 5868,
              exp: 10,
              skills: "Child Engagement, HTML-CSS, JAVASCRIPT, PYTHON",
              country: "Indonesia",
              flag: "https://flagcdn.com/id.svg",
              desc: "Tốt nghiệp ngành Khoa học Máy tính, hơn 10 năm kinh nghiệm trong lĩnh vực CNTT.",
            },
          ].map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col border border-gray-100 overflow-hidden group"
            >
              <div
                className={`w-full rounded-t-2xl overflow-hidden ${t.bg} flex items-center justify-center relative`}
                style={{ height: 200 }}
              >
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-full h-full object-cover z-10 group-hover:scale-110 transition-transform duration-300"
                />
                <button className="absolute right-4 top-4 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-300">
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    className="text-blue-600"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polygon points="10,8 16,12 10,16" fill="currentColor" />
                  </svg>
                </button>
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-1">
                <h3 className="font-bold text-xl md:text-2xl text-gray-900 mb-2">
                  {t.name}
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center text-amber-500">
                    <svg
                      width="16"
                      height="16"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                  <span className="font-semibold text-gray-900">
                    {t.rating}
                  </span>
                  <span className="text-gray-500 text-xs">
                    ({t.reviews.toLocaleString()} đánh giá)
                  </span>
                </div>
                <hr className="my-2 border-gray-200" />
                <div className="text-sm text-gray-700 mb-2">
                  <span className="font-semibold text-blue-600">
                    Kinh nghiệm:
                  </span>{" "}
                  <span className="font-bold text-gray-900">{t.exp} năm</span>
                </div>
                <div className="text-xs text-gray-600 mb-3 line-clamp-2">
                  {t.skills}
                </div>
                <div className="flex items-center gap-2 text-xs mb-3">
                  <img
                    src={t.flag}
                    alt={t.country}
                    className="w-5 h-5 rounded-sm shadow-sm"
                  />
                  <span className="font-semibold text-blue-600">
                    {t.country}
                  </span>
                </div>
                <div className="text-gray-700 text-sm mb-4 line-clamp-2">
                  {t.desc}
                </div>
                <button className="w-full rounded-full bg-blue-700 text-white font-semibold py-3 mt-auto text-base hover:bg-blue-800 transition-all duration-300 shadow-md hover:shadow-lg">
                  Đặt lịch học thử miễn phí
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Teacher;
