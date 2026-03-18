import {
  ArrowLeftOutlined,
  SaveOutlined,
  ClearOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import {
  Button,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Select,
  Typography,
  Checkbox,
  Empty,
  Spin,
  message,
} from "antd";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { lopHocService } from "../../../../services/lopHoc/lopHocService";
import { loaiBaiThiService } from "../../../../services/loaiBaiThi/loaiBaiThiService";
import { baiThiService } from "../../../../services/baiThi/baiThiService";
import { Interface } from "../../../../types";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { useInfoNguoiDungGiaoVien } from "../../../../hooks/useInfoNguoiDungGiaoVien";

const { Title } = Typography;
const { TextArea } = Input;

const TaoBaiTap = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [selectedClassIds, setSelectedClassIds] = useState<number[]>([]);
  const [searchText, setSearchText] = useState("");
  const { infoNguoiDung } = useInfoNguoiDungGiaoVien();
  const idGiaoVien = infoNguoiDung?.idGiaoVien || infoNguoiDung?.id;

  const { data: responseData, isLoading: loading } = useQuery({
    queryKey: ["lopHocGiaoVien", idGiaoVien],
    queryFn: () => lopHocService.getAllLopHocByIdGiaoVien(idGiaoVien!),
    enabled: !!idGiaoVien,
  });

  const { data: loaiBaiThiData, isLoading: loadingLoaiBaiThi } = useQuery({
    queryKey: ["loaiBaiThi"],
    queryFn: () => loaiBaiThiService.getAllLoaiBaiThi(),
  });

  const classes: Interface.LopHocResponseByIdGiaoVien[] =
    (responseData as any)?.data || [];

  const idLoaiBaiThi = Form.useWatch("idLoaiBaiThi", form);
  const isDeLuyen =
    loaiBaiThiData?.data
      ?.find((item: any) => item.idLoaibaithi === idLoaiBaiThi)
      ?.tenloai?.toLowerCase()
      .includes("đề luyện") ||
    loaiBaiThiData?.data
      ?.find((item: any) => item.idLoaibaithi === idLoaiBaiThi)
      ?.tenloai?.toLowerCase()
      .includes("đề luyên");

  const handleBack = () => {
    navigate(-1);
  };

  const createBaiThiMutation = useMutation({
    mutationFn: (data: Interface.CreateBaiThi) =>
      baiThiService.createBaiThi(data),
    onSuccess: (data) => {
      toast.success("Tạo bài thi thành công!");
      setTimeout(() => {
        navigate(`/giaovien/bai-tap-de-thi/tao-cau-hoi/${data.data}`);
      }, 1000);
    },
    onError: (error) => {
      toast.error("Có lỗi xảy ra khi tạo bài thi");
      console.error("Error creating assignment:", error);
    },
  });

  const onFinish = async (values: any) => {
    try {
      if (selectedClassIds.length === 0) {
        message.warning("Vui lòng chọn ít nhất một lớp học!");
        return;
      }

      const promises = selectedClassIds.map((classId) => {
        const payload: Interface.CreateBaiThi = {
          tieude: values.title,
          thoiLuong: values.duration || 0,
          ngayBatDau: values.startDate
            ? values.startDate.toDate
              ? values.startDate.toDate()
              : values.startDate
            : new Date(),
          ngayKetThuc: values.endDate
            ? values.endDate.toDate
              ? values.endDate.toDate()
              : values.endDate
            : new Date(),
          nguoiTao: idGiaoVien!,
          id_Lop: classId,
          mota: values.content || "",
          id_LoaiBaiThi: values.idLoaiBaiThi,
        };
        return createBaiThiMutation.mutateAsync(payload);
      });
      await Promise.all(promises);
    } catch (error) {
      // Error handling is managed in mutation callbacks
    }
  };

  return (
    <div className="max-w-full">
      <ToastContainer />
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={handleBack}
            type="text"
            className="hover:!bg-blue-50 !border !border-blue-100 !rounded-full !w-9 !h-9 flex items-center justify-center !text-blue-600"
          />
          <div>
            <Title level={4} className="!mb-0 !text-gray-900 font-semibold">
              Tạo đề thi / đề luyện
            </Title>
            <p className="text-xs text-gray-500 mt-0.5">
              Thiết lập thông tin bài thi trước khi thêm câu hỏi
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-md p-4 md:p-6">
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ type: "assignment" }}
        >
          <Form.Item
            label={
              <span className="text-gray-700 font-medium">Tiêu đề bài tập</span>
            }
            name="title"
            rules={[{ required: true, message: "Vui lòng nhập tiêu đề!" }]}
          >
            <Input
              placeholder="Nhập tiêu đề..."
              className="!rounded-md !border-gray-300 focus:!border-blue-500 hover:!border-gray-400 !bg-white"
            />
          </Form.Item>

          <div className="mb-5">
            <div className="text-gray-700 font-medium mb-3">
              Lớp học áp dụng
            </div>
            <div className="border border-gray-200 rounded-md overflow-hidden bg-white flex flex-col md:flex-row h-[220px]">
              <div className="w-full md:w-1/3 border-r border-gray-200 bg-gray-50 p-3 flex flex-col">
                <Input
                  placeholder="Tìm kiếm lớp..."
                  prefix={<SearchOutlined className="text-gray-400" />}
                  className="mb-3 !rounded-md !border-gray-300 focus:!border-blue-500 !bg-white"
                  onChange={(e) => setSearchText(e.target.value)}
                />
                <div className="text-xs font-medium text-gray-600 mb-2">
                  Danh sách lớp
                </div>
                <div className="overflow-y-auto flex-1 pr-2 custom-scrollbar">
                  {loading ? (
                    <div className="flex justify-center py-4">
                      <Spin />
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {Object.entries(
                        classes.reduce((acc, curr) => {
                          (acc[curr.tenKhoaHoc] =
                            acc[curr.tenKhoaHoc] || []).push(curr);
                          return acc;
                        }, {} as Record<string, Interface.LopHocResponseByIdGiaoVien[]>)
                      ).map(([courseName, courseClasses]) => {
                        const filteredClasses = courseClasses.filter(
                          (c) =>
                            c.tenKhoaHoc
                              .toLowerCase()
                              .includes(searchText.toLowerCase()) ||
                            c.idLophoc.toString().includes(searchText)
                        );

                        if (filteredClasses.length === 0) return null;

                        return (
                          <div key={courseName} className="mb-3">
                            <div className="text-xs font-semibold text-gray-700 mb-1 px-2 sticky top-0 bg-gray-50 py-1 z-10">
                              {courseName}
                            </div>
                            {filteredClasses.map((c) => (
                              <div
                                key={c.idLophoc}
                                onClick={() => {
                                  const newSelected = selectedClassIds.includes(
                                    c.idLophoc
                                  )
                                    ? selectedClassIds.filter(
                                        (id) => id !== c.idLophoc
                                      )
                                    : [...selectedClassIds, c.idLophoc];
                                  setSelectedClassIds(newSelected);
                                  form.setFieldsValue({
                                    classIds: newSelected,
                                  });
                                }}
                                className={`flex items-center gap-2 p-1.5 rounded cursor-pointer text-sm ${
                                  selectedClassIds.includes(c.idLophoc)
                                    ? "bg-blue-50 text-blue-700"
                                    : "hover:bg-gray-100 text-gray-700"
                                }`}
                              >
                                <Checkbox
                                  checked={selectedClassIds.includes(
                                    c.idLophoc
                                  )}
                                  className="pointer-events-none"
                                />
                                <span>Lớp {c.idLophoc}</span>
                              </div>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div className="w-full md:w-2/3 p-3 bg-white flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-700">
                    Đã chọn ({selectedClassIds.length})
                  </span>
                  {selectedClassIds.length > 0 && (
                    <Button
                      type="text"
                      danger
                      size="small"
                      onClick={() => {
                        setSelectedClassIds([]);
                        form.setFieldsValue({ classIds: [] });
                      }}
                      className="!text-xs"
                    >
                      Bỏ chọn tất cả
                    </Button>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar">
                  {selectedClassIds.length === 0 ? (
                    <Empty
                      description="Chưa chọn lớp nào"
                      image={Empty.PRESENTED_IMAGE_SIMPLE}
                    />
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {classes
                        .filter((c) => selectedClassIds.includes(c.idLophoc))
                        .map((c) => (
                          <div
                            key={c.idLophoc}
                            className="border border-gray-200 rounded-md p-2.5 bg-gray-50 flex flex-col gap-1 relative group"
                          >
                            <div className="font-medium text-gray-800 text-sm">
                              Lớp {c.idLophoc}
                            </div>
                            <div className="text-xs text-gray-600">
                              {c.tenKhoaHoc}
                            </div>
                            <div className="text-xs text-gray-500">
                              Sĩ số: {c.siSoHienTai}/{c.siSoToiDa}
                            </div>
                            <Button
                              type="text"
                              icon={<ClearOutlined />}
                              className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 text-red-500 hover:bg-red-50 !w-5 !h-5 flex items-center justify-center !p-0"
                              size="small"
                              onClick={() => {
                                const newSelected = selectedClassIds.filter(
                                  (id) => id !== c.idLophoc
                                );
                                setSelectedClassIds(newSelected);
                                form.setFieldsValue({ classIds: newSelected });
                              }}
                            />
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <Form.Item
              name="classIds"
              hidden
              rules={[
                { required: true, message: "Vui lòng chọn ít nhất một lớp!" },
              ]}
            >
              <Input />
            </Form.Item>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Form.Item
              label={
                <span className="text-gray-700 font-medium">Loại Bài Thi</span>
              }
              name="idLoaiBaiThi"
              rules={[
                { required: true, message: "Vui lòng chọn loại Bài Thi!" },
              ]}
            >
              <Select
                placeholder="Chọn loại Bài Thi"
                className="w-full !rounded-md !border-gray-300 focus:!border-blue-500 !bg-white"
                loading={loadingLoaiBaiThi}
              >
                {loaiBaiThiData?.data.map((item) => (
                  <Select.Option
                    key={item.idLoaibaithi}
                    value={item.idLoaibaithi}
                  >
                    {item.tenloai}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              label={
                <span className="text-gray-700 font-medium">
                  Thời lượng (phút)
                </span>
              }
              name="duration"
              rules={[
                { required: !isDeLuyen, message: "Vui lòng nhập thời lượng!" },
              ]}
            >
              <InputNumber
                disabled={isDeLuyen}
                placeholder="Nhập thời lượng"
                min={1}
                className="w-full !rounded-md !border-gray-300 focus:!border-blue-500 !bg-white"
              />
            </Form.Item>

            <Form.Item
              label={
                <span className="text-gray-700 font-medium">Ngày bắt đầu</span>
              }
              name="startDate"
              rules={[
                {
                  required: !isDeLuyen,
                  message: "Vui lòng chọn ngày bắt đầu!",
                },
              ]}
            >
              <DatePicker
                disabled={isDeLuyen}
                showTime
                className="w-full !rounded-md !border-gray-300 focus:!border-blue-500 !bg-white"
                placeholder="Chọn ngày bắt đầu"
              />
            </Form.Item>

            <Form.Item
              label={
                <span className="text-gray-700 font-medium">Ngày kết thúc</span>
              }
              name="endDate"
              rules={[
                {
                  required: !isDeLuyen,
                  message: "Vui lòng chọn ngày kết thúc!",
                },
              ]}
            >
              <DatePicker
                disabled={isDeLuyen}
                showTime
                className="w-full !rounded-md !border-gray-300 focus:!border-blue-500 !bg-white"
                placeholder="Chọn ngày kết thúc"
              />
            </Form.Item>
          </div>

          <Form.Item
            label={<span className="text-gray-700 font-medium">Mô tả</span>}
            name="content"
          >
            <TextArea
              rows={4}
              placeholder="Nhập mô tả..."
              className="!rounded-md !border-gray-300 focus:!border-blue-500 !bg-white"
            />
          </Form.Item>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button onClick={handleBack} className="!rounded-md">
              Hủy bỏ
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              icon={<SaveOutlined />}
              className="!rounded-md !bg-blue-600 hover:!bg-blue-700"
            >
              Lưu và tạo câu hỏi
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default TaoBaiTap;
