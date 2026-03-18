import { Progress } from "antd";

interface ExamTimerProps {
  remainingSeconds: number | null;
  totalSeconds: number | null;
  formatTime: (seconds: number) => string;
}

const ExamTimer = ({
  remainingSeconds,
  totalSeconds,
  formatTime,
}: ExamTimerProps) => {
  if (
    remainingSeconds === null ||
    remainingSeconds < 0 ||
    totalSeconds === null ||
    totalSeconds <= 0
  ) {
    return null;
  }

  const percent = Math.max(
    0,
    Math.min(100, (remainingSeconds / totalSeconds) * 100)
  );

  return (
    <div className="mb-5 flex flex-col items-center gap-2">
      <div className="text-[11px] uppercase tracking-wide text-gray-500">
        Thời gian còn lại
      </div>
      <div className="text-3xl md:text-4xl font-bold text-red-600 tabular-nums">
        {formatTime(remainingSeconds)}
      </div>
      <div className="w-full max-w-sm">
        <Progress
          percent={percent}
          showInfo={false}
          strokeColor="#2563eb"
          trailColor="#e5e7eb"
        />
      </div>
    </div>
  );
};

export default ExamTimer;
