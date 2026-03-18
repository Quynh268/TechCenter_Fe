import {
  BankOutlined,
  BookOutlined,
  CalendarOutlined,
  CreditCardOutlined,
  DollarOutlined,
  LockOutlined,
  SafetyCertificateOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Button,
  Card,
  Col,
  Descriptions,
  Divider,
  Radio,
  Row,
  Space,
  Tag,
  Typography,
} from "antd";
import numeral from "numeral";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { RootState } from "../../../store";
import { useMutation } from "@tanstack/react-query";
import { thanhToanService } from "../../../services/thanhToan/thanhToanService";

const { Title, Text } = Typography;

const PayCourse = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<string>("vnpay");

  const { infoNguoiDung } = useSelector(
    (state: RootState) => state.authReducer
  );

  const { khoaHoc, lopHoc } = location.state || {};

  useEffect(() => {
    if (!khoaHoc) {
      navigate("/");
    }
  }, [khoaHoc, navigate]);

  if (!khoaHoc) {
    return null;
  }

  // tạo thanh toán vnpay
  const muTationThanhToan = useMutation({
    mutationFn: async (data) => {
      return thanhToanService.taoThanhToanVnPay(data);
    },
    onSuccess: (res) => {
      if (res.data.paymentUrl.result) {
        window.location.href = res.data.paymentUrl.result;
      } else {
        toast.error("Thanh toán thất bại", {
          position: "top-right",
        });
      }
    },
    onError: (error) => {
      console.error("Lỗi thanh toán:", error);
    },
  });

  const hocPhi = khoaHoc.hocPhi || 0;
  const hasDiscount =
    typeof khoaHoc.idUuDai === "number" &&
    khoaHoc.idUuDai > 0 &&
    typeof khoaHoc.phanTramGiam === "number" &&
    khoaHoc.phanTramGiam > 0;

  const discountedFee = hasDiscount
    ? Math.round(hocPhi * (1 - (khoaHoc.phanTramGiam || 0) / 100))
    : hocPhi;

  const formatDate = (value?: string | Date) => {
    if (!value) return "";
    const d = new Date(value);
    if (isNaN(d.getTime())) return String(value);
    return d.toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  // Format time từ API (giobatdau, gioketthuc)
  const formatTime = (timeString: string) => {
    const date = new Date(timeString);
    return date.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  // xử lý thanh toán
  const handleContinue = () => {
    // Nếu chưa đăng nhập → chuyển sang trang login
    if (!infoNguoiDung) {
      toast.warning("Vui lòng đăng nhập để tiếp tục thanh toán", {
        position: "top-right",
      });
      navigate("/auth/login");
      return;
    }

    const idLophoc =
      lopHoc?.lichHocs?.[0]?.idLophoc ||
      (lopHoc as any)?.idLophoc ||
      (lopHoc as any)?.idLopHoc;

    // Lưu tạm để dùng lại ở trang PayResults
    localStorage.setItem(
      "pending_transaction",
      JSON.stringify({
        idLopHoc: idLophoc,
        idHV: infoNguoiDung.id,
      })
    );

    const data: any = {
      // Nếu có giảm giá thì gửi số tiền đã giảm
      tongTien: discountedFee,
      idHV: infoNguoiDung.id,
    };
    muTationThanhToan.mutate(data);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8 px-4">
      <ToastContainer />
      <div className="container mx-auto max-w-6xl">
        <Row gutter={[24, 24]}>
          {/* Left Column: Payment Method & Course Info */}
          <Col xs={24} lg={16}>
            <Space direction="vertical" size="large" className="w-full">
              {/* Payment Method */}
              <Card
                title={
                  <div className="flex items-center gap-2">
                    <CreditCardOutlined className="text-blue-600" />
                    <Title level={4} style={{ margin: 0 }}>
                      Phương thức thanh toán
                    </Title>
                  </div>
                }
                className="shadow-sm rounded-lg border-0"
                extra={
                  <div className="flex items-center gap-1 text-green-600">
                    <SafetyCertificateOutlined />
                    <Text type="success" strong>
                      An toàn & Bảo mật
                    </Text>
                  </div>
                }
              >
                <Radio.Group
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  value={paymentMethod}
                  className="w-full"
                >
                  <Space direction="vertical" className="w-full">
                    {/* VNPay Option */}
                    <div
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        paymentMethod === "vnpay"
                          ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500"
                          : "border-gray-200 hover:border-blue-300"
                      }`}
                      onClick={() => setPaymentMethod("vnpay")}
                    >
                      <Radio value="vnpay" className="w-full">
                        <div className="flex items-center justify-between w-full ml-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Text strong>Ví VNPAY</Text>
                              <Tag color="blue">Khuyên dùng</Tag>
                            </div>
                            <Text type="secondary" className="text-sm">
                              Thanh toán qua ứng dụng ví điện tử VNPAY
                            </Text>
                          </div>
                          <img
                            src="https://vnpay.vn/wp-content/uploads/2023/05/Logo-VNPAY-QR-1.png"
                            alt="VNPay"
                            className="h-8 object-contain"
                          />
                        </div>
                      </Radio>
                    </div>

                    {/* Cash Option */}
                    <div
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        paymentMethod === "cash"
                          ? "border-green-500 bg-green-50 ring-1 ring-green-500"
                          : "border-gray-200 hover:border-green-300"
                      }`}
                      onClick={() => setPaymentMethod("cash")}
                    >
                      <Radio value="cash" className="w-full">
                        <div className="flex items-center justify-between w-full ml-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Text strong>Tiền mặt</Text>
                              <Tag color="green">Tại trung tâm</Tag>
                            </div>
                            <Text type="secondary" className="text-sm">
                              Thanh toán trực tiếp tại quầy thu ngân
                            </Text>
                          </div>
                          <DollarOutlined className="text-2xl text-green-600" />
                        </div>
                      </Radio>
                    </div>
                  </Space>
                </Radio.Group>
              </Card>

              {/* Course Information */}
              <Card
                title={
                  <div className="flex items-center gap-2">
                    <BookOutlined className="text-blue-600" />
                    <Title level={4} style={{ margin: 0 }}>
                      Thông tin khóa học
                    </Title>
                  </div>
                }
                className="shadow-sm rounded-lg border-0"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-1/3">
                    <div className="aspect-video rounded-lg overflow-hidden relative bg-gray-100">
                      {khoaHoc.anhDaiDien ? (
                        <img
                          src={khoaHoc.anhDaiDien}
                          alt={khoaHoc.tenKhoaHoc}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-4xl">
                          {khoaHoc.tenKhoaHoc?.[0] || "K"}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex-1">
                    <Title level={3} className="mb-4 text-blue-800">
                      {khoaHoc.tenKhoaHoc}
                    </Title>

                    <Descriptions column={1} size="small" bordered>
                      <Descriptions.Item label="Giảng viên">
                        <Space>
                          <Avatar icon={<UserOutlined />} size="small" />
                          <Text strong>
                            {(khoaHoc as any).lichHoc?.hoTenGV ||
                              lopHoc?.hoTenGV ||
                              "Đang cập nhật"}
                          </Text>
                        </Space>
                      </Descriptions.Item>

                      {((khoaHoc as any).lichHoc?.ngayBatDau ||
                        lopHoc?.ngayBatDau) && (
                        <Descriptions.Item label="Khai giảng">
                          <Space>
                            <CalendarOutlined className="text-blue-500" />
                            <Text>
                              {formatDate(
                                (khoaHoc as any).lichHoc?.ngayBatDau ||
                                  lopHoc?.ngayBatDau
                              )}
                            </Text>
                          </Space>
                        </Descriptions.Item>
                      )}

                      {((khoaHoc as any).lichHoc?.lichHocs ||
                        lopHoc?.lichHocs) && (
                        <Descriptions.Item label="Lịch học">
                          <div className="flex flex-wrap gap-2">
                            {(
                              (khoaHoc as any).lichHoc?.lichHocs ||
                              lopHoc?.lichHocs
                            )?.map((lh: any, idx: number) => (
                              <Tag key={idx} color="blue">
                                {lh.thuName}: {formatTime(lh.giobatdau)} -{" "}
                                {formatTime(lh.gioketthuc)}
                              </Tag>
                            ))}
                          </div>
                        </Descriptions.Item>
                      )}

                      <Descriptions.Item label="Số buổi">
                        <Text>
                          {(khoaHoc as any).lichHoc?.soBuoiHoc || "30"} buổi
                        </Text>
                      </Descriptions.Item>
                    </Descriptions>
                  </div>
                </div>
              </Card>
            </Space>
          </Col>

          {/* Right Column: Order Summary */}
          <Col xs={24} lg={8}>
            <div className="sticky top-6">
              <Card
                title={
                  <div className="flex items-center gap-2">
                    <BankOutlined className="text-blue-600" />
                    <Title level={4} style={{ margin: 0 }}>
                      Tóm tắt đơn hàng
                    </Title>
                  </div>
                }
                className="shadow-sm rounded-lg border-0"
              >
                <div className="space-y-4">
                  {/* Giá chi tiết */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Text type="secondary">Học phí gốc</Text>
                      <Text>{numeral(hocPhi).format("0,0 ₫")}</Text>
                    </div>

                    <div className="flex justify-between items-center">
                      <Text type="secondary">Giảm giá</Text>
                      {hasDiscount ? (
                        <Text type="success">
                          -{khoaHoc.phanTramGiam}% (
                          {numeral(hocPhi - discountedFee).format("0,0 ₫")})
                        </Text>
                      ) : (
                        <Text type="secondary">0 ₫</Text>
                      )}
                    </div>
                  </div>

                  <Divider className="my-2" />

                  <div className="flex justify-between items-center">
                    <Text strong className="text-lg">
                      Tổng cộng
                    </Text>
                    {hasDiscount ? (
                      <div className="flex flex-col items-end text-right">
                        <span className="text-sm line-through text-gray-400">
                          {numeral(hocPhi).format("0,0 ₫")}
                        </span>
                        <span className="text-2xl font-bold text-red-600">
                          {numeral(discountedFee).format("0,0 ₫")}
                        </span>
                      </div>
                    ) : (
                      <Text className="text-2xl font-bold text-red-600">
                        {numeral(hocPhi).format("0,0 ₫")}
                      </Text>
                    )}
                  </div>

                  <Button
                    type="primary"
                    size="large"
                    block
                    icon={<LockOutlined />}
                    onClick={handleContinue}
                    loading={muTationThanhToan.isPending}
                    className="h-12 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 border-0 hover:from-blue-700 hover:to-purple-700"
                  >
                    Thanh toán ngay
                  </Button>

                  <div className="text-center">
                    <Text type="secondary" className="text-xs">
                      Bằng việc thanh toán, bạn đồng ý với{" "}
                      <a href="#" className="text-blue-500 hover:underline">
                        Điều khoản sử dụng
                      </a>{" "}
                      của chúng tôi.
                    </Text>
                  </div>
                </div>
              </Card>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default PayCourse;
