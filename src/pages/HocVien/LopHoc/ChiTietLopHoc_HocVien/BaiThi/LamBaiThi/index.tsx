import { useEffect, useMemo, useState, useRef } from "react";
import { Button, Card, Form, Input } from "antd";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { cauHoiService } from "../../../../../../services/cauHoi/cauHoiService";
import { Interface } from "../../../../../../types";
import { baiThiService } from "../../../../../../services/baiThi/baiThiService";
import { ketQuaThiService } from "../../../../../../services/ketQuaThi/ketQuaThiService";
import { RootState, AppDispatch } from "../../../../../../store";
import { setIdKetQuaThi } from "../../../../../../store/features/ketQuaThi/ketQuaThiSlice";
import { useInfoNguoiDung } from "../../../../../../hooks/useInfoNguoiDung";
import ExamHeader from "./ExamHeader";
import ExamTimer from "./ExamTimer";
import QuestionList from "./QuestionList";
import QuestionStatusSidebar from "./QuestionStatusSidebar";

const LamBaiThi = () => {
  const { idBaithi } = useParams<{ idBaithi: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { infoNguoiDung } = useInfoNguoiDung();
  const idHocVien = infoNguoiDung?.idHocVien || infoNguoiDung?.id;

  const idKetQua = useSelector(
    (state: RootState) => state.ketQuaThiReducer.idKetQuaThi
  );

  const [form] = Form.useForm();
  const [codeAnswers, setCodeAnswers] = useState<Record<number, string>>({});
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);
  const [totalSeconds, setTotalSeconds] = useState<number | null>(null);
  const [answeredMap, setAnsweredMap] = useState<Record<number, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const thoiGianBatDauRef = useRef<string | null>(null);
  const hasInsertedKetQuaRef = useRef<boolean>(false);

  const getLanguageExtension = useMemo(
    () => (lang?: string) => {
      switch (lang) {
        case "javascript":
          return [];
        case "python":
          return [];
        case "java":
          return [];
        case "cpp":
          return [];
        case "html":
          return [];
        case "css":
          return [];
        default:
          return [];
      }
    },
    []
  );

  const { data: examInfo, isLoading: examLoading } =
    useQuery<Interface.BaiThiByIdBaiThiResponse | null>({
      queryKey: ["examInfo", idBaithi],
      enabled: !!idBaithi,
      initialData: null,
      queryFn: async () => {
        if (!idBaithi) return null;
        const res = await baiThiService.getInfoLopByIdBaiThi(Number(idBaithi));
        return (res as any)?.data ?? null;
      },
    });

  const { data: questions = [], isLoading: questionsLoading } = useQuery<
    Interface.CauHoiByIdBaiThiResponse[]
  >({
    queryKey: ["examQuestions", idBaithi],
    enabled: !!idBaithi,
    queryFn: async () => {
      if (!idBaithi) return [];
      const res = await cauHoiService.getCauHoiFullByBaiThi(Number(idBaithi));
      return (res as any)?.data ?? [];
    },
  });

  useEffect(() => {
    if (!examInfo) return;
    if (typeof examInfo.thoiLuong === "number" && examInfo.thoiLuong > 0) {
      const total = examInfo.thoiLuong * 60;
      setTotalSeconds(total);
      setRemainingSeconds(total);
      // Lưu thời gian bắt đầu khi bắt đầu làm bài
      if (!thoiGianBatDauRef.current) {
        thoiGianBatDauRef.current = new Date().toISOString();
      }
    }
  }, [examInfo]);

  // Gọi API insertKetQuaThi khi vào thi
  useEffect(() => {
    if (
      !idBaithi ||
      !idHocVien ||
      !examInfo ||
      hasInsertedKetQuaRef.current ||
      idKetQua !== null
    ) {
      return;
    }

    // Chỉ gọi một lần khi có đủ thông tin
    if (thoiGianBatDauRef.current && examInfo.thoiLuong) {
      const thoiGianBatDau = thoiGianBatDauRef.current;
      const thoiLuongPhut = examInfo.thoiLuong;
      const thoiGianKetThuc = new Date(
        new Date(thoiGianBatDau).getTime() + thoiLuongPhut * 60 * 1000
      ).toISOString();

      const insertData: Interface.InsertKetQuaThi = {
        idHocVien: idHocVien,
        idBaiThi: Number(idBaithi),
        lanThi: 1, // Có thể lấy từ API hoặc state nếu có
        thoiGianBatDau: thoiGianBatDau,
        thoiGianKetThuc: thoiGianKetThuc,
        tongDiem: 0,
        trangThai: "DANG_LAM",
        trangThaiCham: "CHO_CHAM",
      };

      hasInsertedKetQuaRef.current = true;
      mutationInsertKetQua.mutate(insertData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idBaithi, idHocVien, examInfo, idKetQua]);

  useEffect(() => {
    if (remainingSeconds === null || remainingSeconds <= 0) return;

    const interval = setInterval(() => {
      setRemainingSeconds((prev) =>
        prev !== null && prev > 0 ? prev - 1 : prev
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [remainingSeconds]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Mutation để tạo kết quả thi khi vào thi
  const mutationInsertKetQua = useMutation({
    mutationFn: (data: Interface.InsertKetQuaThi) =>
      ketQuaThiService.insertKetQuaThi(data),
    onSuccess: (response) => {
      // Lưu idKetQua vào Redux sau khi insert thành công
      // Response có thể là số (idKetQua) hoặc object có idKetQua
      let idKetQua: number | null = null;

      if (typeof response === "number") {
        idKetQua = response;
      } else if (typeof response === "object" && response !== null) {
        idKetQua =
          (response as any)?.data?.idKetQua ||
          (response as any)?.idKetQua ||
          (response as any)?.data ||
          (response as any)?.idKetqua;
      }

      if (idKetQua) {
        dispatch(setIdKetQuaThi(idKetQua));
      } else {
        console.warn("Không tìm thấy idKetQua trong response:", response);
      }
    },
    onError: (error: any) => {
      console.error("Error inserting ket qua thi:", error);
      toast.error(
        error.response?.data?.message ||
          "Có lỗi xảy ra khi bắt đầu làm bài. Vui lòng thử lại."
      );
    },
  });

  // Mutations cho các API calls
  const mutationTracNghiem = useMutation({
    mutationFn: ({
      idKetQua,
      data,
    }: {
      idKetQua: number;
      data: Interface.ChiTietDapAnTracNghiem[];
    }) => ketQuaThiService.insertChiTietDapAnTracNghiem(idKetQua, data),
  });

  const mutationTuLuan = useMutation({
    mutationFn: ({
      idKetQua,
      data,
    }: {
      idKetQua: number;
      data: Interface.ChiTietBaiLamTuLuan[];
    }) => ketQuaThiService.insertChiTietBaiLamTuLuan(idKetQua, data),
  });

  const mutationUpdateKetQua = useMutation({
    mutationFn: (data: Interface.UpdateKetQuaThi) =>
      ketQuaThiService.updateKetQuaThi(data),
  });

  // nộp bài tại đây call api
  const handleSubmit = async (values: any) => {
    if (isSubmitting) return;

    if (!idBaithi) {
      toast.error("Không tìm thấy thông tin bài thi");
      return;
    }

    if (!idKetQua) {
      toast.error("Không tìm thấy kết quả thi. Vui lòng bắt đầu làm bài lại.");
      return;
    }

    try {
      setIsSubmitting(true);

      // Xử lý answers object - lọc bỏ undefined và chuyển đổi key thành number
      const answers = values.answers || {};
      const processedAnswers: Record<number, string> = {};

      // Chỉ lấy các câu trả lời có giá trị (không phải undefined)
      Object.keys(answers).forEach((key) => {
        const idCauHoi = Number(key);
        const answer = answers[key];
        if (answer !== undefined && answer !== null && answer !== "") {
          processedAnswers[idCauHoi] = answer;
        }
      });

      // Xử lý codeAnswers - lọc bỏ các giá trị rỗng
      const processedCodeAnswers: Record<number, string> = {};
      Object.keys(codeAnswers).forEach((key) => {
        const idCauHoi = Number(key);
        const code = codeAnswers[idCauHoi];
        if (code && code.trim() !== "") {
          processedCodeAnswers[idCauHoi] = code;
        }
      });

      const thoiGianKetThuc = new Date().toISOString();

      // 1. Lưu đáp án trắc nghiệm
      const chiTietTracNghiem: Interface.ChiTietDapAnTracNghiem[] = Object.keys(
        processedAnswers
      ).map((key) => ({
        idCauHoi: Number(key),
        dapAnChon: processedAnswers[Number(key)],
      }));

      if (chiTietTracNghiem.length > 0) {
        await mutationTracNghiem.mutateAsync({
          idKetQua,
          data: chiTietTracNghiem,
        });
      }

      // 2. Lưu bài làm tự luận (code)
      const chiTietTuLuan: Interface.ChiTietBaiLamTuLuan[] = Object.keys(
        processedCodeAnswers
      ).map((key) => ({
        idCauHoi: Number(key),
        noiDungTL: processedCodeAnswers[Number(key)],
      }));

      if (chiTietTuLuan.length > 0) {
        await mutationTuLuan.mutateAsync({
          idKetQua,
          data: chiTietTuLuan,
        });
      }

      // 3. Cập nhật kết quả thi: thời gian kết thúc và trạng thái DANG_NOP
      const updateKetQuaThiData: Interface.UpdateKetQuaThi = {
        idKetqua: idKetQua,
        thoiGianKetThuc: thoiGianKetThuc,
        tongDiem: 0, // Sẽ được tính sau khi chấm
        trangThai: "DA_NOP",
        trangThaiCham: "CHO_CHAM",
      };

      await mutationUpdateKetQua.mutateAsync(updateKetQuaThiData);

      toast.success("Nộp bài thành công!");

      // Chờ 2 giây rồi chuyển sang trang Bài thi của lớp
      setTimeout(() => {
        if (examInfo?.idLop) {
          navigate(
            `/hocvien/lop-hoc-hoc-vien/lop-hoc-chi-tiet/${examInfo.idLop}/bai-thi`
          );
        } else {
          // Nếu không có idLop, quay về trang trước
          navigate(-1);
        }
      }, 2000);
    } catch (error: any) {
      console.error("Error submitting exam:", error);
      toast.error(
        error.response?.data?.message ||
          "Có lỗi xảy ra khi nộp bài. Vui lòng thử lại."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Cập nhật answeredMap khi codeAnswers thay đổi
  useEffect(() => {
    if (!questions.length) return;
    const answers = form.getFieldValue("answers") || {};
    const nextMap: Record<number, boolean> = {};
    questions.forEach((q) => {
      const hasChoice = !!answers[q.idCauHoi];
      const hasCode = !!(
        codeAnswers[q.idCauHoi] && codeAnswers[q.idCauHoi].trim() !== ""
      );
      nextMap[q.idCauHoi] = hasChoice || hasCode;
    });
    setAnsweredMap(nextMap);
  }, [codeAnswers, questions, form]);

  const handleValuesChange = (_changedValues: any, allValues: any) => {
    if (!questions.length) return;
    const answers = allValues.answers || {};
    const nextMap: Record<number, boolean> = {};
    questions.forEach((q) => {
      const hasChoice = !!answers[q.idCauHoi];
      const hasCode = !!(
        codeAnswers[q.idCauHoi] && codeAnswers[q.idCauHoi].trim() !== ""
      );
      nextMap[q.idCauHoi] = hasChoice || hasCode;
    });
    setAnsweredMap(nextMap);
  };

  return (
    <div className="min-h-[70vh] flex justify-center py-6 px-2 md:px-4 bg-[#f5f7fb]">
      <ToastContainer />
      <Card className="w-full  shadow-md" bodyStyle={{ padding: 24 }}>
        <ExamHeader examInfo={examInfo} examLoading={examLoading} />

        <ExamTimer
          remainingSeconds={remainingSeconds}
          totalSeconds={totalSeconds}
          formatTime={formatTime}
        />

        <Form
          layout="vertical"
          form={form}
          onFinish={handleSubmit}
          onValuesChange={handleValuesChange}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 gap-4">
            <Form.Item
              label={<span className="font-semibold">Họ và tên:</span>}
              name="hoTen"
              rules={[{ required: true, message: "Vui lòng nhập họ và tên" }]}
            >
              <Input placeholder="Nhập họ và tên" />
            </Form.Item>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-4 gap-6 sm:gap-8">
            <div className="sm:col-span-3">
              <QuestionList
                questions={questions}
                loading={questionsLoading}
                answeredMap={answeredMap}
                codeAnswers={codeAnswers}
                setCodeAnswers={setCodeAnswers}
                getLanguageExtension={getLanguageExtension}
              />
            </div>

            <QuestionStatusSidebar
              questions={questions}
              answeredMap={answeredMap}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 lg:pt-0 lg:hidden">
            <Button onClick={() => navigate(-1)}>Thoát</Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={
                isSubmitting ||
                mutationTracNghiem.isPending ||
                mutationTuLuan.isPending ||
                mutationUpdateKetQua.isPending
              }
              disabled={
                isSubmitting ||
                mutationTracNghiem.isPending ||
                mutationTuLuan.isPending ||
                mutationUpdateKetQua.isPending
              }
            >
              Nộp bài
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default LamBaiThi;
