import { useQuery } from "@tanstack/react-query";
import { khoaHocService } from "../../../services/khoaHoc/khoaHocService";
import CardKhoaHoc from "../../common/CardKhoaHoc";

import SkeletonCard from "../../common/SkeletonCard";

const ListCourse = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["khoahoc"], // key để cache
    queryFn: () => khoaHocService.getAllKhoaHoc(), // hàm gọi API
  });

  return (
    <div className="py-16 md:py-20 px-4 md:px-6 ">
      <div className="w-full max-w-[1360px] mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-blue-800 mb-4 leading-tight">
            Khóa học tin học Online
          </h2>
          <div className="w-24 h-1 bg-gray-300 rounded mx-auto mb-4 relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-emerald-500 via-blue-600 to-blue-700 rounded"></div>
          </div>
          <p className="text-blue-700 font-medium text-base md:text-lg max-w-2xl mx-auto">
            Khám phá các khóa học được thiết kế phù hợp với từng cấp độ, từ
            người mới bắt đầu đến chuyên gia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-6 lg:gap-6">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-full">
                <SkeletonCard />
              </div>
            ))
          ) : isError ? (
            <div className="text-red-500">Có lỗi khi tải dữ liệu.</div>
          ) : (
            // @ts-ignore
            data?.data.map((course: any) => (
              <div key={course.idKhoaHoc} className="h-full">
                <CardKhoaHoc {...course} />
              </div>
            ))
          )}
        </div>

        {/* xem thêm các khóa học */}
        <div className="flex justify-center pt-11">
          <button className="cursor-pointer bg-gradient-to-r from-teal-600 to-blue-800 text-white px-6 py-2 rounded-full font-bold flex items-center gap-2 hover:shadow-lg hover:scale-105 transition-all duration-300">
            Xem Thêm Khóa Học
          </button>
        </div>
      </div>
    </div>
  );
};

export default ListCourse;
