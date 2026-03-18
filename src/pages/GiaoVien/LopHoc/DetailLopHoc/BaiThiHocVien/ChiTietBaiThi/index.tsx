import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import {
  Button,
  Card,
  Descriptions,
  Empty,
  InputNumber,
  Radio,
  Spin,
  Typography,
} from "antd";
import CodeMirror from "@uiw/react-codemirror";
// @ts-ignore
import { oneDark } from "@codemirror/theme-one-dark";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { Interface } from "../../../../../../types";
import { ketQuaThiService } from "../../../../../../services/ketQuaThi/ketQuaThiService";
import { toast, ToastContainer } from "react-toastify";

const { Title, Text } = Typography;

type LocationState = {
  ketQua?: Interface.KetQuaChoGiaoVien;
};

const ChiTietBaiThi = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { idLopHoc, idKetqua } = useParams<{
    idLopHoc: string;
    idKetqua: string;
  }>();
  const location = useLocation();
  const state = location.state as LocationState | undefined;
  const ketQua = state?.ketQua;
  const idKetQuaNumber = idKetqua ? Number(idKetqua) : undefined;

  const { data: chiTietData, isLoading } = useQuery<
    Interface.ChiTietBaiLamByKetQua[]
  >({
    queryKey: ["chiTietBaiLam", idKetQuaNumber],
    enabled: !!idKetQuaNumber,
    queryFn: async () => {
      if (!idKetQuaNumber) return [];
      const res = await ketQuaThiService.getChiTietBaiLamByKetQua(
        idKetQuaNumber
      );
      const data = (res as any)?.data?.data || (res as any)?.data || res;
      return (data as Interface.ChiTietBaiLamByKetQua[]) || [];
    },
  });

  // Lưu đánh giá đúng/sai cho câu tự luận/code: true = đúng, false = sai, undefined = chưa chấm
  const [codeEvaluations, setCodeEvaluations] = useState<
    Record<number, boolean | undefined>
  >({});

  // Tính tổng điểm tự động theo cấu hình điểm của từng câu
  const autoTotalScore = useMemo(() => {
    if (!chiTietData || chiTietData.length === 0) return 0;

    return chiTietData.reduce((sum, item) => {
      // Câu trắc nghiệm: ưu tiên dùng diemTracNghiem nếu backend đã tính,
      // nếu không thì tự tính theo isDung * diem
      if (item.idLoaiCauHoi === 1) {
        if (item.diemTracNghiem !== null && item.diemTracNghiem !== undefined) {
          return sum + item.diemTracNghiem;
        }
        if (item.isDung) {
          return sum + item.diem;
        }
        return sum;
      }

      // Câu tự luận/code: nếu giáo viên đánh dấu đúng thì cộng full điểm, sai thì 0
      if (item.idLoaiCauHoi === 3) {
        const evalResult = codeEvaluations[item.idCauHoi];
        if (evalResult === true) {
          return sum + item.diem;
        }
        return sum;
      }

      return sum;
    }, 0);
  }, [chiTietData, codeEvaluations]);

  const updateKetQuaMutation = useMutation({
    mutationFn: (payload: Interface.UpdateKetQuaThi) =>
      ketQuaThiService.updateKetQuaThi(payload),
    onSuccess: () => {
      // Làm mới danh sách kết quả ở màn trước
      queryClient.invalidateQueries({ queryKey: ["ketQuaChoGiaoVien"] });
      // Thông báo và sau 3 giây quay lại màn danh sách
      toast.success("Chấm điểm thành công, đang quay lại danh sách...", {
        autoClose: 3000,
      });
      setTimeout(() => {
        navigate(-1);
      }, 3000);
    },
  });

  const handleSaveScore = () => {
    if (!idKetQuaNumber) return;
    const payload: Interface.UpdateKetQuaThi = {
      idKetqua: idKetQuaNumber,
      tongDiem: autoTotalScore,
      trangThaiCham: "DA_CHAM",
    };
    updateKetQuaMutation.mutate(payload);
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-[60vh] flex flex-col gap-6 p-6">
      <ToastContainer />
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={handleBack}
        className="self-start"
      >
        Quay lại
      </Button>

      <div>
        <Title level={3} className="mb-1">
          Chấm điểm bài thi
        </Title>
        <Text type="secondary">
          Lớp học ID: {idLopHoc} • Kết quả thi ID: {idKetqua}
        </Text>
      </div>

      <Card title="Thông tin bài thi" className="shadow-sm">
        {ketQua ? (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="Học viên">
              {ketQua.tenHocVien}
            </Descriptions.Item>
            <Descriptions.Item label="Bài thi">
              {ketQua.tieude}
            </Descriptions.Item>
            <Descriptions.Item label="Khóa học">
              {ketQua.tenKhoaHoc}
            </Descriptions.Item>
            <Descriptions.Item label="Lần thi">
              {ketQua.lanThi}
            </Descriptions.Item>
            <Descriptions.Item label="Điểm hiện tại">
              {ketQua.tongdiem}
            </Descriptions.Item>
          </Descriptions>
        ) : (
          <Text type="secondary">
            Không tìm thấy dữ liệu kết quả thi. Vui lòng quay lại danh sách và
            chọn lại.
          </Text>
        )}
      </Card>

      <Card title="Chấm điểm" className="shadow-sm max-w-xl">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Text className="w-32">Điểm số:</Text>
            <InputNumber
              min={0}
              max={10}
              step={0.25}
              className="w-32"
              value={autoTotalScore}
              readOnly
              disabled
            />
          </div>
          <Text type="secondary">
            Điểm tổng được tính tự động dựa trên kết quả trắc nghiệm và đánh giá
            đúng/sai của các câu tự luận/code.
          </Text>
          {/* Có thể bổ sung textarea ghi chú, nút Lưu chấm điểm sau này */}
          <div className="flex gap-3">
            <Button
              type="primary"
              loading={updateKetQuaMutation.isPending}
              onClick={handleSaveScore}
            >
              Lưu chấm điểm
            </Button>
            <Button onClick={handleBack}>Hủy</Button>
          </div>
        </div>
      </Card>

      <Card title="Chi tiết bài làm" className="shadow-sm">
        {isLoading ? (
          <div className="flex justify-center items-center py-10">
            <Spin size="large" tip="Đang tải chi tiết bài làm..." />
          </div>
        ) : !chiTietData || chiTietData.length === 0 ? (
          <Empty description="Chưa có chi tiết bài làm cho kết quả này" />
        ) : (
          <div className="flex flex-col gap-4">
            {chiTietData.map((item) => (
              <Card
                key={item.idCauHoi}
                type="inner"
                title={`Câu ${item.stt} - ${item.loaiCauHoi} (${item.diem} điểm)`}
              >
                <div className="mb-3">
                  <Text strong>Nội dung câu hỏi:</Text>
                  <div
                    className="prose max-w-none mt-1"
                    dangerouslySetInnerHTML={{
                      __html: item.noiDungCauHoi || "",
                    }}
                  />
                </div>

                {item.idLoaiCauHoi === 1 && item.dapAnTracNghiems && (
                  <div className="mb-3">
                    <Text strong>Đáp án trắc nghiệm:</Text>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      {item.dapAnTracNghiems.map((da) => (
                        <li key={da.idDapAn}>
                          <span className="font-medium mr-1">{da.ma}.</span>
                          <span>{da.noiDung}</span>
                          {da.isDung && (
                            <span className="ml-2 text-green-600 font-semibold">
                              (Đáp án đúng)
                            </span>
                          )}
                          {item.dapAnChon === da.ma && !da.isDung && (
                            <span className="ml-2 text-red-500 font-semibold">
                              (Học viên chọn)
                            </span>
                          )}
                          {item.dapAnChon === da.ma && da.isDung && (
                            <span className="ml-2 text-blue-600 font-semibold">
                              (Học viên chọn - Đúng)
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-2 text-sm text-gray-600">
                      <span className="font-medium">Kết quả: </span>
                      {item.isDung
                        ? "Học viên trả lời đúng"
                        : "Học viên trả lời sai"}
                      {item.diemTracNghiem !== null &&
                        item.diemTracNghiem !== undefined && (
                          <span className="ml-2">
                            (Điểm trắc nghiệm: {item.diemTracNghiem})
                          </span>
                        )}
                    </div>
                  </div>
                )}

                {item.idLoaiCauHoi === 3 && (
                  <div className="mb-1">
                    <Text strong>Bài làm tự luận/code của học viên:</Text>
                    <div className="mt-2 border border-gray-200 rounded-md overflow-hidden">
                      {item.noiDungTuLuan ? (
                        <CodeMirror
                          value={item.noiDungTuLuan}
                          height="260px"
                          theme={oneDark}
                          editable={false}
                        />
                      ) : (
                        <div className="p-3 bg-gray-50 text-gray-500">
                          Học viên chưa trả lời.
                        </div>
                      )}
                    </div>

                    <div className="mt-3 flex flex-col gap-2">
                      <Text strong>Đánh giá của giáo viên:</Text>
                      <Radio.Group
                        value={
                          codeEvaluations[item.idCauHoi] === undefined
                            ? null
                            : codeEvaluations[item.idCauHoi]
                        }
                        onChange={(e) =>
                          setCodeEvaluations((prev) => ({
                            ...prev,
                            [item.idCauHoi]: e.target.value,
                          }))
                        }
                      >
                        <Radio.Button value={true}>Đúng</Radio.Button>
                        <Radio.Button value={false}>Sai</Radio.Button>
                      </Radio.Group>
                      <Text type="secondary">
                        Điểm câu này:{" "}
                        <span className="font-semibold">
                          {codeEvaluations[item.idCauHoi] ? item.diem : 0}
                        </span>{" "}
                        / {item.diem}
                      </Text>
                    </div>
                  </div>
                )}

                {item.diemGv !== null && item.diemGv !== undefined && (
                  <div className="mt-2 text-sm text-gray-700">
                    <span className="font-medium">Điểm giáo viên chấm:</span>{" "}
                    {item.diemGv}
                  </div>
                )}
                {item.nhanXetGv && (
                  <div className="mt-1 text-sm text-gray-700">
                    <span className="font-medium">Nhận xét giáo viên:</span>{" "}
                    {item.nhanXetGv}
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default ChiTietBaiThi;
