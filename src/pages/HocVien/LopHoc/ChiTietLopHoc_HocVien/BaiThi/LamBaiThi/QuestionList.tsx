import { Card, Empty, Form, Radio, Spin, Typography } from "antd";
import { Interface } from "../../../../../../types";
import CodeMirror from "@uiw/react-codemirror";
// @ts-ignore
import { oneDark } from "@codemirror/theme-one-dark";

const { Text } = Typography;

interface QuestionListProps {
  questions: Interface.CauHoiByIdBaiThiResponse[];
  loading: boolean;
  answeredMap: Record<number, boolean>;
  codeAnswers: Record<number, string>;
  setCodeAnswers: React.Dispatch<React.SetStateAction<Record<number, string>>>;
  getLanguageExtension: (lang?: string) => any[];
}

const QuestionList = ({
  questions,
  loading,
  answeredMap,
  codeAnswers,
  setCodeAnswers,
  getLanguageExtension,
}: QuestionListProps) => {
  if (loading) {
    return (
      <div className="flex justify-center py-6">
        <Spin tip="Đang tải câu hỏi..." />
      </div>
    );
  }

  if (questions.length === 0) {
    return <Empty description="Không có câu hỏi nào cho bài thi này" />;
  }

  return (
    <div className="space-y-6 md:space-y-8">
      {questions.map((q, index) => (
        <Card
          key={q.idCauHoi}
          className="border border-gray-200"
          bodyStyle={{ padding: 16 }}
        >
          <div className="mb-3 font-medium">
            <div className="mb-1 flex items-center justify-between gap-2">
              <div>
                Câu {index + 1}{" "}
                <Text className="font-normal">({q.diem} điểm)</Text>
              </div>
              {answeredMap[q.idCauHoi] && (
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200">
                  Đã trả lời
                </span>
              )}
            </div>
            <div
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: q.cauhoi }}
            />
          </div>

          {q.dapAns && q.dapAns.length > 0 && (
            <Form.Item
              name={["answers", q.idCauHoi]}
              rules={[{ required: true, message: "Vui lòng chọn đáp án" }]}
              className="!mb-0"
            >
              <Radio.Group className="flex flex-col gap-2">
                {q.dapAns.map((d: Interface.DapAn) => (
                  <Radio key={d.idDapAn} value={d.ma}>
                    <span className="font-medium">{d.ma}.</span>{" "}
                    {d.cauHoiDapAn && (
                      <span className="ml-1">{d.cauHoiDapAn}</span>
                    )}
                  </Radio>
                ))}
              </Radio.Group>
            </Form.Item>
          )}

          {/* Câu hỏi code */}
          {q.cauHoiCode && (
            <div className="mt-4 space-y-3">
              {q.cauHoiCode.codeMau && (
                <div>
                  <div className="mb-2 font-semibold text-sm text-gray-700">
                    Code mẫu
                  </div>
                  <div className="border border-gray-200 rounded-md overflow-hidden">
                    <CodeMirror
                      value={q.cauHoiCode.codeMau}
                      height="220px"
                      extensions={getLanguageExtension(q.cauHoiCode.ngonNgu)}
                      theme={oneDark}
                      editable={false}
                    />
                  </div>
                </div>
              )}

              <div>
                <div className="mb-2 font-semibold text-sm text-gray-700">
                  Bài làm của bạn
                </div>
                <div className="border border-gray-200 rounded-md overflow-hidden">
                  <CodeMirror
                    value={codeAnswers[q.idCauHoi] || ""}
                    height="260px"
                    extensions={getLanguageExtension(q.cauHoiCode.ngonNgu)}
                    theme={oneDark}
                    onChange={(value: string) => {
                      setCodeAnswers((prev) => ({
                        ...prev,
                        [q.idCauHoi]: value,
                      }));
                    }}
                    placeholder="Nhập lời giải code của bạn..."
                  />
                </div>
              </div>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
};

export default QuestionList;
