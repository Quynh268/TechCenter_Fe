import {
    BankOutlined,
    CalendarOutlined,
    CheckCircleFilled,
    CloseCircleFilled,
    CustomerServiceOutlined,
    HomeOutlined,
    PrinterOutlined,
    RedoOutlined,
    SafetyCertificateOutlined,
} from "@ant-design/icons";
import { useMutation } from "@tanstack/react-query";
import { Button, Card, Col, Divider, Row, Space, Tag, Typography } from "antd";
import { useEffect, useState, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { dangKyLopService } from "../../../services/dangKyLop/dangKyLopService";
import { Interface } from "../../../types";

const { Title, Text } = Typography;

const PayResults = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [status, setStatus] = useState<"success" | "error" | "loading">("loading");

    // VNPay specific parameters
    const vnp_ResponseCode = searchParams.get("vnp_ResponseCode");
    const vnp_Amount = searchParams.get("vnp_Amount");
    const vnp_TransactionNo = searchParams.get("vnp_TransactionNo");
    const vnp_OrderInfo = searchParams.get("vnp_OrderInfo");
    const vnp_BankCode = searchParams.get("vnp_BankCode");
    const vnp_PayDate = searchParams.get("vnp_PayDate");
    const vnp_TxnRef = searchParams.get("vnp_TxnRef");

    const mutationDangKyHoc = useMutation({
        mutationFn: (form: Interface.DangKyHocForm) => dangKyLopService.dangKyLop(form),
        onSuccess: () => {
            console.log("Đăng ký lớp học thành công");
            setStatus("success");
        },
        onError: (error) => {
            console.error("Lỗi đăng ký lớp học:", error);
            setStatus("error");
        }
    });

    const hasCalledMutation = useRef(false);

    useEffect(() => {
        if (vnp_ResponseCode === "00") {
            // Keep loading status until mutation finishes

            if (!hasCalledMutation.current) {
                hasCalledMutation.current = true;

                const amount = vnp_Amount ? Number(vnp_Amount) / 100 : 0;

                // Retrieve pending transaction details
                const pendingTransaction = localStorage.getItem("pending_transaction");
                let idLopHoc = null;
                let idHV = null;

                if (pendingTransaction) {
                    try {
                        const parsed = JSON.parse(pendingTransaction);
                        idLopHoc = parsed.idLopHoc;
                        idHV = parsed.idHV;
                        // Clear storage to prevent reuse
                        localStorage.removeItem("pending_transaction");
                    } catch (e) {
                        console.error("Error parsing pending transaction", e);
                    }
                }

                const form: Interface.DangKyHocForm = {
                    tongTien: amount,
                    ngayDangKy: new Date().toISOString(),
                    idLopHoc: idLopHoc,
                    idHV: idHV,
                    insertHoaDonDTO: {
                        maHd: vnp_TransactionNo,
                        tongtien: amount.toString(),
                        ghichu: vnp_OrderInfo,
                        trangthai: "Đã thanh toán",
                        idLophoc: idLopHoc ? String(idLopHoc) : null,
                        idHocvien: idHV
                    }
                };

                mutationDangKyHoc.mutate(form);
            }
        } else if (vnp_ResponseCode) {
            setStatus("error");
        } else {
            setStatus("error");
        }
    }, [vnp_ResponseCode, vnp_Amount, vnp_TransactionNo, vnp_OrderInfo]);

    // Helper to format currency
    const formatCurrency = (amount: string | null) => {
        if (!amount) return "0 ₫";
        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(Number(amount) / 100);
    };

    // Helper to format VNPay date (yyyyMMddHHmmss)
    const formatPayDate = (dateStr: string | null) => {
        if (!dateStr || dateStr.length !== 14) return new Date().toLocaleString("vi-VN");
        const year = dateStr.substring(0, 4);
        const month = dateStr.substring(4, 6);
        const day = dateStr.substring(6, 8);
        const hour = dateStr.substring(8, 10);
        const minute = dateStr.substring(10, 12);
        const second = dateStr.substring(12, 14);
        return `${day}/${month}/${year} ${hour}:${minute}:${second}`;
    };

    const handlePrint = () => {
        window.print();
    };

    const renderSuccess = () => (
        <Card className="shadow-2xl rounded-3xl overflow-hidden border-0 max-w-2xl w-full mx-auto relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-600" />

            <div className="text-center pt-8 pb-4">
                <CheckCircleFilled className="text-6xl text-green-500 mb-4 shadow-green-200 drop-shadow-lg" />
                <Title level={2} className="m-0 text-green-600">Thanh toán thành công!</Title>
                <Text type="secondary" className="text-base">Cảm ơn bạn đã sử dụng dịch vụ của TechCenter</Text>
            </div>

            <div className="bg-gray-50/80 rounded-2xl p-6 mx-4 mb-6 border border-gray-100">
                <div className="flex flex-col items-center mb-6">
                    <Text type="secondary" className="uppercase text-xs tracking-wider mb-1">Tổng thanh toán</Text>
                    <Text className="text-3xl font-bold text-gray-800">{formatCurrency(vnp_Amount)}</Text>
                    <Tag color="success" className="mt-2 rounded-full px-3 border-0 bg-green-100 text-green-700">
                        Đã thanh toán
                    </Tag>
                </div>

                <Divider className="my-4 border-dashed border-gray-300" />

                <Space direction="vertical" className="w-full" size="middle">
                    <Row justify="space-between">
                        <Col><Text type="secondary">Mã giao dịch:</Text></Col>
                        <Col><Text strong copyable>{vnp_TransactionNo}</Text></Col>
                    </Row>
                    <Row justify="space-between">
                        <Col><Text type="secondary">Mã đơn hàng:</Text></Col>
                        <Col><Text strong>{vnp_TxnRef}</Text></Col>
                    </Row>
                    <Row justify="space-between">
                        <Col><Text type="secondary">Ngân hàng:</Text></Col>
                        <Col>
                            <Space>
                                <BankOutlined className="text-blue-500" />
                                <Text strong>{vnp_BankCode}</Text>
                            </Space>
                        </Col>
                    </Row>
                    <Row justify="space-between">
                        <Col><Text type="secondary">Thời gian:</Text></Col>
                        <Col>
                            <Space>
                                <CalendarOutlined className="text-orange-500" />
                                <Text>{formatPayDate(vnp_PayDate)}</Text>
                            </Space>
                        </Col>
                    </Row>
                    <Row justify="space-between" align="top">
                        <Col><Text type="secondary">Nội dung:</Text></Col>
                        <Col className="max-w-[200px] text-right">
                            <Text>{vnp_OrderInfo ? decodeURIComponent(vnp_OrderInfo.replace(/\+/g, " ")) : "Thanh toán khóa học"}</Text>
                        </Col>
                    </Row>
                </Space>
            </div>

            <div className="px-4 pb-8">
                <Row gutter={[16, 16]} justify="center">
                    <Col xs={24} sm={12}>
                        <Button
                            type="primary"
                            block
                            size="large"
                            icon={<HomeOutlined />}
                            onClick={() => navigate("/")}
                            className="bg-gray-800 hover:bg-gray-700 border-0 h-12 rounded-xl font-medium"
                        >
                            Về trang chủ
                        </Button>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Button
                            block
                            size="large"
                            icon={<PrinterOutlined />}
                            onClick={handlePrint}
                            className="h-12 rounded-xl font-medium text-gray-600 border-gray-300 hover:text-gray-800 hover:border-gray-400"
                        >
                            In hóa đơn
                        </Button>
                    </Col>
                </Row>

                <div className="mt-8 text-center">
                    <Space className="text-gray-400 text-sm">
                        <SafetyCertificateOutlined />
                        <span>Giao dịch được bảo mật bởi VNPay</span>
                    </Space>
                </div>
            </div>
        </Card>
    );

    const renderError = () => (
        <Card className="shadow-2xl rounded-3xl overflow-hidden border-0 max-w-2xl w-full mx-auto relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-400 to-pink-600" />

            <div className="text-center pt-10 pb-6">
                <CloseCircleFilled className="text-6xl text-red-500 mb-4 shadow-red-200 drop-shadow-lg" />
                <Title level={2} className="m-0 text-red-600">Thanh toán thất bại</Title>
                <Text type="secondary" className="text-base block mt-2 max-w-md mx-auto">
                    Rất tiếc, giao dịch của bạn không thể thực hiện. Vui lòng kiểm tra lại thông tin hoặc thử phương thức khác.
                </Text>
            </div>

            <div className="bg-red-50 rounded-2xl p-6 mx-4 mb-8 border border-red-100">
                <Space direction="vertical" className="w-full">
                    <div className="flex justify-between items-center">
                        <Text type="secondary">Mã lỗi:</Text>
                        <Tag color="error" className="m-0 text-base px-3 py-1">{vnp_ResponseCode || "UNKNOWN"}</Tag>
                    </div>
                    {vnp_TxnRef && (
                        <div className="flex justify-between items-center">
                            <Text type="secondary">Mã tham chiếu:</Text>
                            <Text strong>{vnp_TxnRef}</Text>
                        </div>
                    )}
                    <div className="flex justify-between items-center">
                        <Text type="secondary">Thời gian:</Text>
                        <Text>{formatPayDate(vnp_PayDate)}</Text>
                    </div>
                </Space>
            </div>

            <div className="px-4 pb-8">
                <Row gutter={[16, 16]} justify="center">
                    <Col xs={24} sm={12}>
                        <Button
                            type="primary"
                            danger
                            block
                            size="large"
                            icon={<RedoOutlined />}
                            onClick={() => navigate(-1)}
                            className="h-12 rounded-xl font-medium shadow-lg shadow-red-200"
                        >
                            Thử lại ngay
                        </Button>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Button
                            block
                            size="large"
                            icon={<CustomerServiceOutlined />}
                            className="h-12 rounded-xl font-medium text-gray-600 border-gray-300 hover:text-blue-600 hover:border-blue-400"
                        >
                            Liên hệ hỗ trợ
                        </Button>
                    </Col>
                </Row>

                <div className="mt-6 text-center">
                    <Button type="link" onClick={() => navigate("/")} className="text-gray-500 hover:text-gray-800">
                        Quay về trang chủ
                    </Button>
                </div>
            </div>
        </Card>
    );

    return (
        <div className="min-h-screen py-12 px-4 flex items-center justify-center">
            {status === "loading" ? (
                <Card className="w-full max-w-md text-center py-12 rounded-2xl shadow-lg">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <Text>Đang xử lý kết quả giao dịch và đăng ký khóa học...</Text>
                </Card>
            ) : status === "success" ? renderSuccess() : renderError()}
        </div>
    );
};

export default PayResults;