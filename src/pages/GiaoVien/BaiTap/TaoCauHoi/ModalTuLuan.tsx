import { Form, Input, Modal } from "antd";
import { useEffect } from "react";

interface ModalTuLuanProps {
    open: boolean;
    onCancel: () => void;
    onOk: (values: any) => void;
}

const ModalTuLuan = ({ open, onCancel, onOk }: ModalTuLuanProps) => {
    
    const [form] = Form.useForm();

    useEffect(() => {
        if (open) {
            form.resetFields();
        }
    }, [open, form]);

    const handleOk = () => {
        form.validateFields().then(values => {
            onOk(values);
            form.resetFields();
        });
    };

    return (
        <Modal
            title="Tạo câu hỏi tự luận"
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
                    rules={[{ required: true, message: 'Vui lòng nhập nội dung câu hỏi!' }]}
                >
                    <Input.TextArea rows={6} placeholder="Nhập nội dung câu hỏi tự luận..." />
                </Form.Item>

                <Form.Item
                    name="answer"
                    label="Đáp án gợi ý (Optional)"
                >
                    <Input.TextArea rows={4} placeholder="Nhập đáp án gợi ý..." />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default ModalTuLuan;
