import { EditOutlined, UploadOutlined } from "@ant-design/icons";
import {
  Avatar,
  Button,
  Col,
  DatePicker,
  Form,
  Input,
  Radio,
  Row,
  Spin,
  Typography,
  Upload,
} from "antd";
import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import dayjs from "dayjs";
import { useSelector } from "react-redux";
import { RootState } from "../../../../store";
import { hocVienService } from "../../../../services/hocvien/hocvienService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const { Text } = Typography;

const General: React.FC = () => {
  const info = useSelector((s: RootState) => s.authReducer.infoNguoiDung);
  const idHocVien = info?.idHocVien || info?.id;
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["getHocVienByIdHocVien", idHocVien],
    queryFn: () => hocVienService.getHocVienById(idHocVien),
    enabled: !!idHocVien,
  });
  
   useEffect(() => {
    if (data) {
      form.setFieldsValue({
        fullName: data.hoTenHv,
        username: data.tenDangNhap,
        email: data.email,
        gender: data.gioiTinhHv,
        ngaySinhHv: data.ngaySinhHv ? dayjs(data.ngaySinhHv) : null,
        address: data.diaChiHv,
        avatar: data.anhHv,
      });
    }
   }, [data, form]);


   const mutation = useMutation({
    mutationFn: (formData: FormData) => hocVienService.updateHocVien(formData),
    onSuccess: () => {
      toast.success("Cập nhật thông tin thành công");
      queryClient.invalidateQueries({ queryKey: ["getHocVienByIdHocVien", idHocVien] });
    },
    onError: (error) => {
      toast.error("Cập nhật thông tin thất bại");
    },
   });

   const onFinish = (values: any) => {
    const formData = new FormData();
    formData.append("idHocVien", idHocVien?.toString() || "");
    formData.append("hoTenHv", values.fullName);
    formData.append("gioiTinhHv", values.gender);
    formData.append("ngaySinhHv", values.ngaySinhHv ? dayjs(values.ngaySinhHv).format("YYYY-MM-DD") : "");
    formData.append("diaChiHv", values.address);
    if (file) {
      formData.append("anhHv", file);
    }

    mutation.mutate(formData);
  };

  const handleBeforeUpload = (file: any) => {
      setFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      return false;
  };

  return (
    <div style={{ backgroundColor: "#fff", padding: "24px", borderRadius: "8px" }}>
      <ToastContainer />
      <Spin spinning={isLoading}>
      <Row gutter={[24, 24]}>
        {/* Avatar Section */}
        <Col span={24}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <Avatar
              size={80}
              src={previewUrl || data?.anhHv}
              style={{ backgroundColor: "#1e3a8a", fontSize: "32px" }}
            >
              {data?.hoTenHv?.charAt(0) || data?.tenDangNhap?.charAt(0) || "U"}
            </Avatar>
            <div>
              <Upload
                showUploadList={false}
                beforeUpload={handleBeforeUpload}
              >
                <Button icon={<UploadOutlined />}>Tải lên</Button>
              </Upload>
              <div style={{ marginTop: "8px" }}>
                <Text type="secondary" style={{ fontSize: "12px" }}>
                  Tải lên file ảnh và kích thước tối đa 5MB
                </Text>
              </div>
            </div>
          </div>
        </Col>

        {/* Form Section */}
        <Col span={24}>
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
          >
            <Row gutter={24}>
              <Col span={12}>
                <Form.Item label="Họ và tên" name="fullName">
                  <Input placeholder="Nhập họ và tên" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Username" name="username">
                  <Input placeholder="Username..." disabled />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label="Ngày sinh"
                  name="ngaySinhHv"
                  rules={[
                    { required: true, message: "Vui lòng nhập ngày sinh" },
                  ]}
                >
                  <DatePicker style={{ width: "100%" }} placeholder="Ngày sinh" format="DD/MM/YYYY" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Email" name="email">
                  <Input disabled />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item label="Giới tính" name="gender">
                  <Radio.Group>
                    <Radio value="Nam">Nam</Radio>
                    <Radio value="Nữ">Nữ</Radio>
                  </Radio.Group>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Địa chỉ" name="address">
                  <Input placeholder="Nhập địa chỉ..." />
                </Form.Item>
              </Col>

              <Col span={24} style={{ textAlign: "right" }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={mutation.isPending}
                  disabled={mutation.isPending}
                  style={{
                    color: "#fff",
                    fontWeight: 500,
                  }}
                >
                  Cập nhật
                </Button>
              </Col>
            </Row>
          </Form>
        </Col>
      </Row>
      </Spin>
    </div>
  );
};

export default General;
