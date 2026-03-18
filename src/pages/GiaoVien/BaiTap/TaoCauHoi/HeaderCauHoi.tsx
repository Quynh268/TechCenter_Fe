import { Button, Typography } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

const HeaderCauHoi = () => {
  const navigate = useNavigate();
  const handleBack = () => {
    navigate(-1);
  };
  return (
    <div className="flex items-center gap-4 mb-6">
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={handleBack}
        type="text"
        className="hover:!bg-blue-50 !rounded-full !w-10 !h-10 flex items-center justify-center !text-blue-700"
      />
      <div>
        <Title level={3} className="!mb-0 !text-[#1e3a8a] font-bold">
          Tạo câu hỏi trắc nghiệm
        </Title>
        <Text type="secondary">
          Soạn thảo câu hỏi và đáp án cho bài kiểm tra
        </Text>
      </div>
    </div>
  );
};

export default HeaderCauHoi;
