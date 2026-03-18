import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Radio } from "antd";
import { useEffect, useState } from "react";
import SunEditor from "suneditor-react";
import "suneditor/dist/css/suneditor.min.css";

interface ModalTracNghiemProps {
  open: boolean;
  onCancel: () => void;
  onOk: (values: any) => void;
}

const ModalTracNghiem = ({ open, onCancel, onOk }: ModalTracNghiemProps) => {
  const [form] = Form.useForm();

  const [options, setOptions] = useState([
    { id: 1, label: "A", value: "" },
    { id: 2, label: "B", value: "" },
    { id: 3, label: "C", value: "" },
    { id: 4, label: "D", value: "" },
  ]);

  useEffect(() => {
    if (open) {
      form.setFieldsValue({
        options: options.map((opt) => ({ content: opt.value })),
      });
    }
  }, [open, form]);

  const addOption = () => {
    const nextLabel = String.fromCharCode(65 + options.length);
    setOptions([...options, { id: Date.now(), label: nextLabel, value: "" }]);
  };

  const removeOption = (id: number) => {
    if (options.length <= 2) return;
    const newOptions = options.filter((opt) => opt.id !== id);
    const reLabeled = newOptions.map((opt, index) => ({
      ...opt,
      label: String.fromCharCode(65 + index),
    }));
    setOptions(reLabeled);
  };

  const handleOk = () => {
    form.validateFields().then((values) => {
      const formattedValues = {
        ...values,
        options: options.map((opt, index) => ({
          label: opt.label,
          content: values.options?.[index]?.content || "",
        })),
      };
      onOk(formattedValues);
      form.resetFields();
    });
  };

  return (
    <Modal
      title="Tạo câu hỏi trắc nghiệm"
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      width={800}
      centered
      okText="Lưu câu hỏi"
      cancelText="Hủy bỏ"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="content"
          label="Nội dung câu hỏi"
          rules={[
            { required: true, message: "Vui lòng nhập nội dung câu hỏi!" },
          ]}
        >
          <SunEditor
            setOptions={{
              buttonList: [
                ["bold", "italic", "underline"],
                ["list", "align", "fontColor"],
              ],
            }}
          />
        </Form.Item>

        <div className="mb-4">
          <label className="block mb-2 font-medium">
            Danh sách đáp án (Chọn đáp án đúng)
          </label>
          <Form.Item
            name="correctAnswer"
            rules={[{ required: true, message: "Vui lòng chọn đáp án đúng!" }]}
            className="mb-0"
          >
            <Radio.Group className="w-full flex flex-col gap-3">
              {options.map((option, index) => (
                <div key={option.id} className="flex items-start gap-3">
                  <Radio value={option.label} className="mt-2" />
                  <Form.Item
                    name={["options", index, "content"]}
                    rules={[
                      {
                        required: true,
                        message: "Vui lòng nhập nội dung đáp án!",
                      },
                    ]}
                    className="mb-0 flex-1"
                  >
                    <Input
                      placeholder={`Đáp án ${option.label}`}
                      prefix={
                        <span className="font-bold text-gray-500 mr-1">
                          {option.label}.
                        </span>
                      }
                    />
                  </Form.Item>
                  {options.length > 2 && (
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => removeOption(option.id)}
                    />
                  )}
                </div>
              ))}
            </Radio.Group>
          </Form.Item>
        </div>

        <Button type="dashed" block icon={<PlusOutlined />} onClick={addOption}>
          Thêm đáp án
        </Button>
      </Form>
    </Modal>
  );
};

export default ModalTracNghiem;
