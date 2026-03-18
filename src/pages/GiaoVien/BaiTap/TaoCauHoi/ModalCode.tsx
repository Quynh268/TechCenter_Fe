import { Form, Modal, Select } from "antd";
import { useEffect, useState, useMemo } from "react";
import CodeMirror from "@uiw/react-codemirror";
import SunEditor from "suneditor-react";
import "suneditor/dist/css/suneditor.min.css";
// @ts-ignore
import { javascript } from "@codemirror/lang-javascript";
// @ts-ignore
import { python } from "@codemirror/lang-python";
// @ts-ignore
import { java } from "@codemirror/lang-java";
// @ts-ignore
import { cpp } from "@codemirror/lang-cpp";
// @ts-ignore
import { html } from "@codemirror/lang-html";
// @ts-ignore
import { css } from "@codemirror/lang-css";
// @ts-ignore
import { oneDark } from "@codemirror/theme-one-dark";

interface ModalCodeProps {
  open: boolean;
  onCancel: () => void;
  onOk: (values: any) => void;
}

const languageOptions = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
];

const ModalCode = ({ open, onCancel, onOk }: ModalCodeProps) => {
  const [form] = Form.useForm();
  const [codeSample, setCodeSample] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");

  const languageExtension = useMemo(() => {
    switch (selectedLanguage) {
      case "javascript":
        return [javascript({ jsx: true })];
      case "python":
        return [python()];
      case "java":
        return [java()];
      case "cpp":
        return [cpp()];
      case "html":
        return [html()];
      case "css":
        return [css()];
      default:
        return [javascript({ jsx: true })];
    }
  }, [selectedLanguage]);

  useEffect(() => {
    if (open) {
      form.resetFields();
      setCodeSample("");
      setSelectedLanguage("javascript");
    }
  }, [open, form]);

  const handleOk = () => {
    form.validateFields().then((values) => {
      onOk({
        ...values,
        codeSample: codeSample,
        language: selectedLanguage,
      });
      form.resetFields();
      setCodeSample("");
      setSelectedLanguage("javascript");
    });
  };

  return (
    <Modal
      title="Tạo câu hỏi viết code"
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      width={900}
      centered
      okText="Lưu câu hỏi"
      cancelText="Hủy bỏ"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="content"
          label="Nội dung câu hỏi"
          rules={[
            { required: true, message: "Vui lòng nhập nội dung bài toán!" },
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

        <Form.Item label="Ngôn ngữ lập trình">
          <Select
            value={selectedLanguage}
            onChange={setSelectedLanguage}
            className="w-full !rounded-md"
            options={languageOptions}
          />
        </Form.Item>

        <Form.Item label="Code mẫu (Optional)">
          <div className="border border-gray-300 rounded-md overflow-hidden">
            <CodeMirror
              value={codeSample}
              height="300px"
              extensions={languageExtension}
              theme={oneDark}
              onChange={(value) => setCodeSample(value)}
              placeholder="Nhập code mẫu..."
            />
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalCode;
