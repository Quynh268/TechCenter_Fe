import { useState } from "react";
import { useParams } from "react-router-dom";
import { Button, Card, Typography, message, Spin, Empty } from "antd";
import {
  UploadOutlined,
  FileTextOutlined,
  VideoCameraOutlined,
  DownloadOutlined,
  UserOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { tailieuService } from "../../../../../services/tailieu/tailieuService";
import { Interface } from "../../../../../types";
import ModalThemTaiLieu from "./ModalThemTaiLieu";

const { Title, Text } = Typography;

const TaiLieuLopHoc = () => {
  const { idLopHoc } = useParams<{ idLopHoc: string }>();
  const [showAddForm, setShowAddForm] = useState(false);
  const queryClient = useQueryClient();

  // Query để lấy danh sách tài liệu
  const { data: taiLieuResponse, isLoading } = useQuery({
    queryKey: ["tailieu", idLopHoc],
    queryFn: async () => {
      const res = await tailieuService.getTaiLieuByLop(Number(idLopHoc!));
      return res;
    },
    enabled: !!idLopHoc,
  });

  const mutation = useMutation({
    mutationFn: async ({
      formData,
      idLopHocParam,
    }: {
      formData: FormData;
      idLopHocParam: number;
    }) => {
      const res = await tailieuService.insertTaiLieu(formData, idLopHocParam);
      return res;
    },
    onSuccess: () => {
      toast.success("Thêm tài liệu thành công!");
      setShowAddForm(false);
      queryClient.invalidateQueries({ queryKey: ["tailieu", idLopHoc] });
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Có lỗi xảy ra khi thêm tài liệu"
      );
    },
  });

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "Chưa có";
      return date.toLocaleDateString("vi-VN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Chưa có";
    }
  };

  const getFileIcon = (loaiFile?: string, urltailieu?: string) => {
    if (
      loaiFile?.includes("video") ||
      urltailieu?.match(/\.(mp4|avi|mov|wmv)$/i)
    ) {
      return <VideoCameraOutlined className="text-4xl text-purple-500" />;
    }
    return <FileTextOutlined className="text-4xl text-orange-500" />;
  };

  const handleDownload = (url: string) => {
    if (!url) {
      message.warning("Link tài liệu không hợp lệ");
      return;
    }
    window.open(url, "_blank");
  };

  const documents: Interface.TaiLieuLopHoc[] = Array.isArray(taiLieuResponse)
    ? taiLieuResponse
    : (taiLieuResponse?.data as Interface.TaiLieuLopHoc[]) || [];

  return (
    <div className="p-6">
      <ToastContainer />
      <div className="mb-6 flex justify-between items-center">
        <Title level={3} className="mb-0">
          Tài liệu mới nhất
        </Title>
        <Button
          type="primary"
          icon={<UploadOutlined />}
          onClick={() => setShowAddForm(true)}
        >
          Thêm tài liệu
        </Button>
      </div>

      <ModalThemTaiLieu
        open={showAddForm}
        onCancel={() => setShowAddForm(false)}
        onSuccess={() => setShowAddForm(false)}
        idLopHoc={idLopHoc}
        onSubmit={async (formData: FormData, idLopHocParam: number) => {
          await mutation.mutateAsync({ formData, idLopHocParam });
        }}
        isPending={mutation.isPending}
      />

      {isLoading ? (
        <div className="text-center py-12">
          <Spin size="large" />
          <div className="mt-4 text-gray-500">Đang tải tài liệu...</div>
        </div>
      ) : !documents || documents.length === 0 ? (
        <Empty
          description={
            <Text className="text-gray-500">Chưa có tài liệu nào</Text>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map((doc: Interface.TaiLieuLopHoc) => (
            <Card
              key={doc.idTailieu}
              hoverable
              className="shadow-sm hover:shadow-md transition-shadow"
              bodyStyle={{ padding: 20 }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  {getFileIcon(doc.loaiFile, doc.urltailieu)}
                </div>
                <div className="flex-1 min-w-0">
                  <Title
                    level={5}
                    className="mb-2 text-base font-semibold line-clamp-2"
                    style={{ marginBottom: 8 }}
                  >
                    {doc.tieudetl}
                  </Title>
                  {doc.motatl && (
                    <Text className="text-xs text-gray-500 mb-2 line-clamp-2 block">
                      {doc.motatl}
                    </Text>
                  )}
                  <div className="space-y-2 text-sm text-gray-600">
                    {(doc as any).tenKhoaHoc && (
                      <div className="flex items-center gap-2">
                        <FileTextOutlined className="text-gray-400 text-xs" />
                        <Text className="text-xs text-blue-600 font-medium">
                          {(doc as any).tenKhoaHoc}
                        </Text>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <CalendarOutlined className="text-gray-400" />
                      <Text className="text-xs">
                        {formatDate(
                          doc.ngayCapNhat ||
                            doc.ngaydangtl ||
                            (doc as any).ngaydangt1
                        )}
                      </Text>
                    </div>
                    <div className="flex items-center gap-2">
                      <UserOutlined className="text-gray-400" />
                      <Text className="text-xs">
                        {doc.hotengv || "Chưa có"}
                      </Text>
                    </div>
                    {doc.soLuotTai !== undefined && (
                      <div className="flex items-center gap-2">
                        <DownloadOutlined className="text-gray-400" />
                        <Text className="text-xs">
                          {doc.soLuotTai || 0} lượt tải
                        </Text>
                      </div>
                    )}
                  </div>
                  <Button
                    type="link"
                    icon={<DownloadOutlined />}
                    onClick={() => handleDownload(doc.urltailieu)}
                    className="mt-3 p-0 h-auto"
                  >
                    Tải xuống
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaiLieuLopHoc;
