import { Button, Card, Typography } from "antd";
import { Interface } from "../../../../../../types";

const { Text } = Typography;

interface QuestionStatusSidebarProps {
  questions: Interface.CauHoiByIdBaiThiResponse[];
  answeredMap: Record<number, boolean>;
}

const QuestionStatusSidebar = ({
  questions,
  answeredMap,
}: QuestionStatusSidebarProps) => {
  return (
    <div className="sm:col-span-1 sm:sticky sm:top-4 h-fit">
      <Card
        title={
          <span className="font-semibold text-gray-800">
            Trạng thái câu hỏi
          </span>
        }
        className="border border-slate-100 shadow-sm"
        bodyStyle={{ padding: 16 }}
      >
        {questions.length === 0 ? (
          <Text type="secondary" className="text-xs">
            Không có câu hỏi.
          </Text>
        ) : (
          <>
            <div className="flex items-center justify-between mb-3 text-xs text-gray-600">
              <span>
                Đã làm:{" "}
                <span className="font-semibold text-emerald-600">
                  {questions.filter((q) => answeredMap[q.idCauHoi]).length}
                </span>{" "}
                / {questions.length}
              </span>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-8 gap-2 mb-4">
              {questions.map((q, index) => {
                const done = answeredMap[q.idCauHoi];
                return (
                  <div
                    key={q.idCauHoi}
                    className={`flex items-center justify-center h-8 rounded-md text-xs font-semibold cursor-default border ${
                      done
                        ? "bg-emerald-500 text-white border-emerald-500"
                        : "bg-gray-50 text-gray-700 border-gray-200"
                    }`}
                  >
                    {index + 1}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 text-[11px] text-gray-500 mb-3">
              <div className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-full bg-emerald-500" />
                <span>Đã trả lời</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-full bg-gray-300" />
                <span>Chưa trả lời</span>
              </div>
            </div>

            <Button
              type="primary"
              htmlType="submit"
              className="w-full font-semibold"
            >
              Nộp bài
            </Button>
          </>
        )}
      </Card>
    </div>
  );
};

export default QuestionStatusSidebar;
