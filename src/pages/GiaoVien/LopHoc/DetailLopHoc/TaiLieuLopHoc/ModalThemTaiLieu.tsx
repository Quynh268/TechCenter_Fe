import { useState, useEffect } from "react";
import {
  Form,
  Input,
  Button,
  Upload,
  Switch,
  Modal,
  Space,
  message,
} from "antd";
import { UploadOutlined, FileTextOutlined } from "@ant-design/icons";
import type { UploadFile } from "antd/es/upload/interface";
import { toast } from "react-toastify";

const { TextArea } = Input;

interface ModalThemTaiLieuProps {
  open: boolean;
  onCancel: () => void;
  onSuccess: () => void;
  idLopHoc: string | undefined;
  onSubmit: (formData: FormData, idLopHoc: number) => Promise<any>;
  isPending?: boolean;
}

const ModalThemTaiLieu = ({
  open,
  onCancel,
  onSuccess,
  idLopHoc,
  onSubmit,
  isPending = false,
}: ModalThemTaiLieuProps) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  // Reset form khi modal mở/đóng
  useEffect(() => {
    if (open) {
      form.resetFields();
      setFileList([]);
    }
  }, [open, form]);

  const handleBeforeUpload = (file: File) => {
    const isLt50M = file.size / 1024 / 1024 < 50;
    if (!isLt50M) {
      message.error("File phải nhỏ hơn 50MB!");
      return Upload.LIST_IGNORE;
    }
    return false;
  };

  const handleFileChange = ({ fileList: newFileList }: any) => {
    setFileList(newFileList);
  };

  const handleFinish = async (values: any) => {
    if (fileList.length === 0) {
      toast.error("Vui lòng chọn file tài liệu!");
      return;
    }

    const formData = new FormData();
    formData.append("tieudetl", values.tieudetl);
    formData.append("motatl", values.motatl || "");
    formData.append("isPublic", values.isPublic ? "true" : "false");

    fileList.forEach((file) => {
      if (file.originFileObj) {
        formData.append("file", file.originFileObj);
      }
    });

    try {
      if (!idLopHoc) {
        toast.error("Không tìm thấy thông tin lớp học!");
        return;
      }
      await onSubmit(formData, Number(idLopHoc));
      form.resetFields();
      setFileList([]);
      onSuccess();
    } catch (error) {
      // Error handling is done in parent component
    }
  };

  const handleCancel = () => {
    form.resetFields();
    setFileList([]);
    onCancel();
  };

  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <FileTextOutlined className="text-blue-500" />
          <span>Thêm tài liệu mới</span>
        </div>
      }
      open={open}
      onCancel={handleCancel}
      footer={null}
      width={700}
      centered
    >
      <p className="text-gray-500 text-sm mb-4">
        Tải lên tài liệu để chia sẻ với học viên trong lớp học
      </p>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{ isPublic: true }}
      >
        <Form.Item
          label={<span className="font-medium">Tiêu đề tài liệu</span>}
          name="tieudetl"
          rules={[
            { required: true, message: "Vui lòng nhập tiêu đề tài liệu!" },
            { max: 200, message: "Tiêu đề không được quá 200 ký tự" },
          ]}
        >
          <Input
            placeholder="Nhập tiêu đề tài liệu..."
            size="large"
            className="rounded-md"
          />
        </Form.Item>

        <Form.Item
          label={<span className="font-medium">Mô tả</span>}
          name="motatl"
          rules={[{ max: 500, message: "Mô tả không được quá 500 ký tự" }]}
        >
          <TextArea
            rows={4}
            placeholder="Nhập mô tả tài liệu (tùy chọn)..."
            className="rounded-md"
            showCount
            maxLength={500}
          />
        </Form.Item>

        <Form.Item
          label={<span className="font-medium">File tài liệu</span>}
          required
          rules={[
            {
              validator: () => {
                if (fileList.length === 0) {
                  return Promise.reject(
                    new Error("Vui lòng chọn file tài liệu!")
                  );
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <Upload
            fileList={fileList}
            beforeUpload={handleBeforeUpload}
            onChange={handleFileChange}
            maxCount={1}
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip,.rar,.mp4,.avi,.mov,.wmv"
          >
            <Button
              icon={<UploadOutlined />}
              size="large"
              className="rounded-md"
            >
              Chọn file
            </Button>
          </Upload>
          <p className="text-gray-500 text-xs mt-2">
            Hỗ trợ: PDF, Word, Excel, PowerPoint, Text, ZIP, RAR, Video (Tối đa
            50MB)
          </p>
        </Form.Item>

        <Form.Item
          label={<span className="font-medium">Công khai</span>}
          name="isPublic"
          valuePropName="checked"
          tooltip="Bật để tất cả học viên có thể xem, tắt để chỉ giáo viên xem được"
        >
          <Switch checkedChildren="Công khai" unCheckedChildren="Riêng tư" />
        </Form.Item>

        <Form.Item className="mb-0">
          <Space className="w-full justify-end">
            <Button onClick={handleCancel} size="large" className="rounded-md">
              Hủy
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={isPending}
              className="rounded-md"
            >
              Thêm tài liệu
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalThemTaiLieu;
