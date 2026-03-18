import { useState, useEffect } from "react";
import { Button, Space, Card, DatePicker, Tag, Tooltip, Spin } from "antd";
import {
  CalendarOutlined,
  PrinterOutlined,
  LeftOutlined,
  RightOutlined,
  ReloadOutlined,
  ClockCircleOutlined,
  BookOutlined,
  PlayCircleOutlined,
} from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import { lichHocService } from "../../../services/lichHoc/lichHocService";
import { useInfoNguoiDung } from "../../../hooks/useInfoNguoiDung";
import { Interface } from "../../../types";
import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/vi";
import localeData from "dayjs/plugin/localeData";
import weekday from "dayjs/plugin/weekday";
import isoWeek from "dayjs/plugin/isoWeek";

dayjs.extend(localeData);
dayjs.extend(weekday);
dayjs.extend(isoWeek);
dayjs.locale("vi");

const timeSlots = [
  { key: "sang", label: "Sáng", startPeriod: 1, endPeriod: 6 },
  { key: "chieu", label: "Chiều", startPeriod: 7, endPeriod: 12 },
  { key: "toi", label: "Tối", startPeriod: 13, endPeriod: 20 },
];

const getEventColor = () => {
  return "linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)"; // Default blue
};

// Helper to determine session based on starting hour
const getSession = (startHour: number) => {
  if (startHour < 12) return "sang";
  if (startHour < 18) return "chieu";
  return "toi";
};

const LichHoc = () => {
  const { infoNguoiDung } = useInfoNguoiDung();
  const idHocVien = infoNguoiDung?.idHocVien || infoNguoiDung?.id;
  const [currentDate, setCurrentDate] = useState<Dayjs>(dayjs());
  const [weekDays, setWeekDays] = useState<
    { date: Dayjs; label: string; key: string }[]
  >([]);

  // Calculate start and end of week (Mon-Sun)
  const startOfWeek = currentDate.startOf("isoWeek");
  const endOfWeek = currentDate.endOf("isoWeek");

  useEffect(() => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = startOfWeek.add(i, "day");
      days.push({
        date: d,
        label: d.format("dddd"), // Thứ 2, Thứ 3...
        key: d.format("YYYY-MM-DD"),
      });
    }
    setWeekDays(days);
  }, [currentDate]);

  const { data: lichHocData, isLoading } = useQuery({
    queryKey: ["lichHoc", idHocVien, startOfWeek.format("YYYY-MM-DD")],
    queryFn: () =>
      lichHocService.getLichHocChiTietByHocVienTheoTuan(
        idHocVien!,
        startOfWeek.format("YYYY-MM-DD"),
        endOfWeek.format("YYYY-MM-DD")
      ),
    enabled: !!idHocVien,
  });

  const lichHocList: Interface.LichHocChiTiet[] = lichHocData?.data || [];

  const handlePrevWeek = () => setCurrentDate(currentDate.subtract(1, "week"));
  const handleNextWeek = () => setCurrentDate(currentDate.add(1, "week"));
  const handleCurrentWeek = () => setCurrentDate(dayjs());

  const handleThamGiaLopHoc = (urlBuoiHoc: string) => {
    if (urlBuoiHoc) {
      window.open(urlBuoiHoc, "_blank");
    }
  };

  const renderEventCard = (event: Interface.LichHocChiTiet) => {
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
            {event.tenKhoaHoc}
          </div>
          <Tag
            color="gold"
            className="m-0 text-[10px] flex items-center gap-1 border-none bg-white/20 text-white"
          >
            <BookOutlined />
            <span>Lý thuyết</span>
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
              Giờ: {event.gioBatDau}h - {event.gioKetThuc}h
            </span>
          </div>
        </div>
        {event.urlBuoiHoc && (
          <div className="mt-2 pt-2 border-t border-white/20">
            <Button
              type="primary"
              size="small"
              icon={<PlayCircleOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                handleThamGiaLopHoc(event.urlBuoiHoc);
              }}
              block
              className="bg-white text-blue-600 hover:bg-white/90 border-none font-semibold"
            >
              Tham gia lớp học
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
              Lịch học, lịch thi theo tuần
            </h2>
            <div className="text-gray-500 mt-1 text-sm">
              Theo dõi thời khóa biểu và lịch thi trong tuần hiện tại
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

      {/* Calendar Grid */}
      <Spin spinning={isLoading} tip="Đang tải lịch học...">
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-md">
          {/* Header */}
          <div
            className="grid grid-cols-8 text-white"
            style={{
              gridTemplateColumns: "100px repeat(7, 1fr)",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
          >
            <div className="p-4 border-r border-white/20 font-semibold text-sm flex items-center justify-center">
              Ca học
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
                className="p-4 border-r border-gray-200 flex items-center justify-center font-semibold text-sm text-amber-800"
                style={{
                  background:
                    "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
                }}
              >
                {slot.label}
              </div>
              {weekDays.map((day, dayIndex) => {
                // Filter events for this day and session
                const dayEvents = lichHocList.filter((event) => {
                  const eventDate = dayjs(event.ngayHoc).format("YYYY-MM-DD");
                  const session = getSession(event.gioBatDau);
                  return eventDate === day.key && session === slot.key;
                });

                return (
                  <div
                    key={`${day.key}-${slot.key}`}
                    className={`p-2 bg-gray-50 hover:bg-blue-50 transition-all duration-200 ${
                      dayIndex < weekDays.length - 1
                        ? "border-r border-gray-200"
                        : ""
                    }`}
                  >
                    {dayEvents.length > 0 ? (
                      dayEvents.map((event) => renderEventCard(event))
                    ) : (
                      <div className="h-full w-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        {/* Empty placeholder if needed */}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Spin>

      {/* Legend */}
      <div className="bg-white rounded-xl p-5 mt-5 shadow-sm">
        <h4 className="m-0 mb-4 text-gray-900 text-base font-semibold">
          Chú thích
        </h4>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded shadow-sm"
              style={{
                background: "linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)",
              }}
            ></div>
            <span>Lịch học</span>
          </div>
          {/* Add more legends if we have different types in the future */}
        </div>
      </div>
    </div>
  );
};

export default LichHoc;
