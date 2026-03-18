import {
  BookOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  LeftOutlined,
  PrinterOutlined,
  ReloadOutlined,
  RightOutlined,
  PlayCircleOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Button,
  Card,
  DatePicker,
  Empty,
  message,
  Space,
  Spin,
  Tag,
  Tooltip,
} from "antd";
import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/vi";
import isoWeek from "dayjs/plugin/isoWeek";
import localeData from "dayjs/plugin/localeData";
import weekday from "dayjs/plugin/weekday";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useInfoNguoiDungGiaoVien } from "../../../hooks/useInfoNguoiDungGiaoVien";
import { lichHocService } from "../../../services/lichHoc/lichHocService";
import { Interface } from "../../../types";

dayjs.extend(localeData);
dayjs.extend(weekday);
dayjs.extend(isoWeek);
dayjs.locale("vi");

const timeSlots = [
  { key: "sang", label: "Sáng", startHour: 0, endHour: 12 },
  { key: "chieu", label: "Chiều", startHour: 12, endHour: 18 },
  { key: "toi", label: "Tối", startHour: 18, endHour: 24 },
];

const getEventColor = () => "linear-gradient(135deg, #10b981 0%, #22c55e 100%)";

const getSession = (timeString: string) => {
  // Parse time string "HH:mm:ss" and extract hour
  const hour = parseInt(timeString.split(":")[0], 10);
  if (hour < 12) return "sang";
  if (hour < 18) return "chieu";
  return "toi";
};

const formatTime = (timeString: string) => {
  // Format "HH:mm:ss" to "HH:mm"
  const [hours, minutes] = timeString.split(":");
  return `${hours}:${minutes}`;
};

const LichDay = () => {
  const { infoNguoiDung } = useInfoNguoiDungGiaoVien();
  const idGiaoVien = infoNguoiDung?.idGiaoVien || infoNguoiDung?.id;
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [currentDate, setCurrentDate] = useState<Dayjs>(dayjs());
  const [weekDays, setWeekDays] = useState<
    { date: Dayjs; label: string; key: string }[]
  >([]);
  const [currentTime, setCurrentTime] = useState<Dayjs>(dayjs());

  const startOfWeek = currentDate.startOf("isoWeek");
  const endOfWeek = currentDate.endOf("isoWeek");

  useEffect(() => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = startOfWeek.add(i, "day");
      days.push({
        date: d,
        label: d.format("dddd"),
        key: d.format("YYYY-MM-DD"),
      });
    }
    setWeekDays(days);
  }, [currentDate]);

  // Cập nhật thời gian hiện tại mỗi phút để kiểm tra điều kiện hiển thị nút
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(dayjs());
    }, 60000); // Cập nhật mỗi phút

    return () => clearInterval(interval);
  }, []);

  const { data: lichDayData, isLoading } = useQuery({
    queryKey: ["lichDayGiaoVien", idGiaoVien, startOfWeek.format("YYYY-MM-DD")],
    queryFn: () =>
      lichHocService.getLichHocGiaoVienTheoTuan(
        idGiaoVien!,
        startOfWeek.format("YYYY-MM-DD"),
        endOfWeek.format("YYYY-MM-DD")
      ),
    enabled: !!idGiaoVien,
  });

  const lichDayList: Interface.LichHocGiaoVienTuan[] = Array.isArray(
    (lichDayData as any)?.data
  )
    ? (lichDayData as any).data
    : Array.isArray(lichDayData)
    ? (lichDayData as Interface.LichHocGiaoVienTuan[])
    : [];

  const handlePrevWeek = () => setCurrentDate(currentDate.subtract(1, "week"));
  const handleNextWeek = () => setCurrentDate(currentDate.add(1, "week"));
  const handleCurrentWeek = () => setCurrentDate(dayjs());

  // Mutation để cập nhật URL buổi học
  const updateUrlMutation = useMutation({
    mutationFn: (idLhct: number) => lichHocService.updateUrlBuoiHoc(idLhct),
    onSuccess: () => {
      message.success("Mở lớp thành công!");
      // Refresh lại danh sách lịch học
      queryClient.invalidateQueries({
        queryKey: ["lichDayGiaoVien", idGiaoVien],
      });
    },
    onError: (error: any) => {
      const errorMessage =
        error?.message || "Có lỗi xảy ra khi mở lớp. Vui lòng thử lại!";
      message.error(errorMessage);
      console.error("Lỗi khi mở lớp:", error);
    },
  });

  // Kiểm tra thời gian hiện tại có trong khoảng giờ học không
  const isCurrentTimeInRange = (
    ngayHoc: string,
    gioBatDau: string,
    gioKetThuc: string
  ): boolean => {
    const now = currentTime;
    const today = now.format("YYYY-MM-DD");
    const eventDate = dayjs(ngayHoc).format("YYYY-MM-DD");

    // Kiểm tra xem có phải ngày học không
    if (today !== eventDate) {
      return false;
    }

    // Parse giờ bắt đầu và kết thúc
    const [startHour, startMin] = gioBatDau.split(":").map(Number);
    const [endHour, endMin] = gioKetThuc.split(":").map(Number);

    // Tạo dayjs object cho giờ bắt đầu và kết thúc trong ngày hôm nay
    const startTime = now.hour(startHour).minute(startMin).second(0);
    let endTime = now.hour(endHour).minute(endMin).second(0);

    // Nếu giờ kết thúc < giờ bắt đầu (ví dụ: 22:00 - 02:00), thì giờ kết thúc là ngày hôm sau
    if (endTime.isBefore(startTime)) {
      endTime = endTime.add(1, "day");
    }

    // Kiểm tra thời gian hiện tại có trong khoảng không
    return now.isAfter(startTime) && now.isBefore(endTime);
  };

  const handleMoLop = (event: Interface.LichHocGiaoVienTuan) => {
    if (!event.idLHCT) {
      message.error("Không tìm thấy thông tin buổi học");
      return;
    }

    // Gọi API để cập nhật URL buổi học
    updateUrlMutation.mutate(event.idLHCT);
  };

  const handleThamGiaLopHoc = (urlBuoiHoc: string) => {
    if (urlBuoiHoc) {
      window.open(urlBuoiHoc, "_blank");
    } else {
      message.warning("Chưa có link lớp học");
    }
  };

  const handleDiemDanh = (event: Interface.LichHocGiaoVienTuan) => {
    if (!event.idLHCT || !event.idLop) {
      message.error("Không tìm thấy thông tin buổi học");
      return;
    }
    navigate(`/giaovien/lich-day/diemdanh/${event.idLop}/${event.idLHCT}`);
  };

  const renderEventCard = (event: Interface.LichHocGiaoVienTuan) => {
    const isInTimeRange = isCurrentTimeInRange(
      event.ngayHoc,
      event.gioBatDau,
      event.gioKetThuc
    );

    return (
      <Card
        key={event.idLichHoc}
        size="small"
        className="mb-2 border-none rounded-lg shadow-sm cursor-pointer transition-all duration-300 hover:shadow-md"
        style={{
          background: getEventColor(),
        }}
        bodyStyle={{ padding: "10px" }}
        hoverable
      >
        <div className="flex items-start justify-between gap-2 mb-1">
          <div className="text-white font-semibold text-xs leading-snug drop-shadow-sm">
            {event.tieuDeBuoiHoc}
          </div>
          <Tag
            color="gold"
            className="m-0 text-[10px] border-none bg-white/20 text-white"
          >
            <BookOutlined />
            <span>Lớp {event.idLop}</span>
          </Tag>
        </div>
        <div className="text-white/95 text-[11px] leading-tight drop-shadow-sm space-y-1">
          <div className="flex items-center gap-1">
            <CalendarOutlined />{" "}
            <span>{dayjs(event.ngayHoc).format("DD/MM/YYYY")}</span>
          </div>
          <div className="flex items-center gap-1">
            <ClockCircleOutlined />{" "}
            <span>
              Giờ: {formatTime(event.gioBatDau)} -{" "}
              {formatTime(event.gioKetThuc)}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <BookOutlined /> <span>{event.tenKhoaHoc}</span>
          </div>
        </div>
        {isInTimeRange && (
          <div className="mt-2 pt-2 border-t border-white/20 space-y-2">
            {event.urlBuoiHoc ? (
              <Button
                type="primary"
                size="small"
                icon={<PlayCircleOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  handleThamGiaLopHoc(event.urlBuoiHoc!);
                }}
                block
                className="bg-white text-emerald-600 hover:bg-white/90 border-none font-semibold"
              >
                Tham gia lớp học
              </Button>
            ) : (
              <Button
                type="primary"
                size="small"
                icon={<PlayCircleOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  handleMoLop(event);
                }}
                loading={updateUrlMutation.isPending}
                block
                className="bg-white text-emerald-600 hover:bg-white/90 border-none font-semibold"
              >
                Mở lớp
              </Button>
            )}
            <Button
              size="small"
              icon={<UserOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                handleDiemDanh(event);
              }}
              block
              className="bg-white/20 text-white hover:bg-white/30 border border-white/30 font-semibold"
            >
              Điểm danh học viên
            </Button>
          </div>
        )}
      </Card>
    );
  };

  return (
    <div className="">
      <div className="bg-white rounded-xl p-6 shadow-sm mb-5">
        <div className="flex items-start sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="m-0 text-gray-900 text-2xl font-semibold">
              Lịch dạy theo tuần
            </h2>
            <div className="text-gray-500 mt-1 text-sm">
              Theo dõi lịch dạy của bạn trong tuần hiện tại
            </div>
          </div>
          <Space size="middle" wrap>
            <DatePicker
              value={currentDate}
              onChange={(date) => date && setCurrentDate(date)}
              picker="week"
              placeholder="Chọn tuần"
              className="rounded-md"
              format={"Tuần ww, YYYY"}
            />
          </Space>
        </div>

        <Space className="mb-2" size="middle" wrap>
          <Tooltip title="Về tuần hiện tại">
            <Button
              type="primary"
              className="rounded-md shadow-blue-200 shadow-sm"
              icon={<ReloadOutlined />}
              onClick={handleCurrentWeek}
            >
              Hiện tại
            </Button>
          </Tooltip>
          <Tooltip title="In lịch tuần">
            <Button
              className="rounded-md"
              icon={<PrinterOutlined />}
              onClick={() => window.print()}
            >
              In lịch
            </Button>
          </Tooltip>
          <Space size={0}>
            <Tooltip title="Tuần trước">
              <Button
                className="rounded-l-md"
                icon={<LeftOutlined />}
                onClick={handlePrevWeek}
              >
                Trở về
              </Button>
            </Tooltip>
            <Tooltip title="Tuần sau">
              <Button
                className="rounded-r-md"
                icon={<RightOutlined />}
                onClick={handleNextWeek}
              >
                Tiếp
              </Button>
            </Tooltip>
          </Space>
        </Space>
      </div>

      <Spin spinning={isLoading} tip="Đang tải lịch dạy...">
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-md">
          {/* Header */}
          <div
            className="grid grid-cols-8 text-white"
            style={{
              gridTemplateColumns: "100px repeat(7, 1fr)",
              background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
            }}
          >
            <div className="p-4 border-r border-white/20 font-semibold text-sm flex items-center justify-center">
              Ca dạy
            </div>
            {weekDays.map((day, index) => (
              <div
                key={day.key}
                className={`p-4 text-center font-semibold ${
                  index < weekDays.length - 1 ? "border-r border-white/20" : ""
                }`}
              >
                <div className="text-sm capitalize">{day.label}</div>
                <div className="text-xs opacity-80 font-normal mt-0.5">
                  {day.date.format("DD/MM")}
                </div>
              </div>
            ))}
          </div>

          {/* Time Slots */}
          {timeSlots.map((slot) => (
            <div
              key={slot.key}
              className="grid border-t border-gray-200"
              style={{
                gridTemplateColumns: "100px repeat(7, 1fr)",
                minHeight: "140px",
              }}
            >
              <div
                className="p-4 border-r border-gray-200 flex items-center justify-center font-semibold text-sm text-emerald-900"
                style={{
                  background:
                    "linear-gradient(135deg, #bbf7d0 0%, #6ee7b7 100%)",
                }}
              >
                {slot.label}
              </div>
              {weekDays.map((day, dayIndex) => {
                const dayEvents = lichDayList.filter((event) => {
                  const eventDate = dayjs(event.ngayHoc).format("YYYY-MM-DD");
                  const session = getSession(event.gioBatDau);
                  return eventDate === day.key && session === slot.key;
                });

                return (
                  <div
                    key={`${day.key}-${slot.key}`}
                    className={`p-2 bg-gray-50 hover:bg-emerald-50 transition-all duration-200 ${
                      dayIndex < weekDays.length - 1
                        ? "border-r border-gray-200"
                        : ""
                    }`}
                  >
                    {dayEvents.length > 0 ? (
                      dayEvents.map((event) => renderEventCard(event))
                    ) : (
                      <div className="h-full w-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        {/* Placeholder ô trống */}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}

          {lichDayList.length === 0 && !isLoading && (
            <div className="p-6 text-center text-gray-500">
              <Empty description="Chưa có lịch dạy trong tuần này" />
            </div>
          )}
        </div>
      </Spin>
    </div>
  );
};

export default LichDay;
