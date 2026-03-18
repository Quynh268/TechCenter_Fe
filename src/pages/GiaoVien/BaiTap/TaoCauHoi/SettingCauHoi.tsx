import { SaveOutlined } from "@ant-design/icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, Card, Divider, Form, InputNumber, Select } from "antd";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { cauHoiService } from "../../../../services/cauHoi/cauHoiService";
import { Interface } from "../../../../types";
import ModalTracNghiem from "./ModalTracNghiem";
import ModalCode from "./ModalCode";

const SettingCauHoi = () => {
  const { idBaiThi } = useParams();
  const form = Form.useFormInstance();
  const queryClient = useQueryClient();

  const { data: loaiCauHoiData, isLoading } = useQuery({
    queryKey: ["loaiCauHoi"],
    queryFn: () => cauHoiService.getAllLoaiCauHoi(),
  });
  const [idCauHoi, setIdCauHoi] = useState<number>();
  const [modalTracNghiemVisible, setModalTracNghiemVisible] = useState(false);
  const [modalCodeVisible, setModalCodeVisible] = useState(false);

  const createCauHoi = useMutation({
    mutationFn: (data: Interface.CreateCauHoi) =>
      cauHoiService.InsertCauHoi(data),
    onSuccess: (data, variables) => {
      if (data.data) {
        queryClient.invalidateQueries({ queryKey: ["cauHoi", idBaiThi] });
        setIdCauHoi(data.data.idCauHoi);
        const selectedType = loaiCauHoiData?.data?.find(
          (item: any) => item.id_LoaiCauHoi === variables.idLoaiCauHoi
        );
        if (selectedType) {
          const typeId = selectedType?.id_LoaiCauHoi || "";

          if (typeId === 1) {
            setModalTracNghiemVisible(true);
          }
          if (typeId === 3) {
            setModalCodeVisible(true);
          }
        }
      }
    },
    onError: (error) => {
      toast.error("Có lỗi xảy ra khi tạo câu hỏi");
      console.error("Error creating assignment:", error);
    },
  });

  const updateCauHoi = useMutation({
    mutationFn: (data: Interface.UpdateCauHoi) =>
      cauHoiService.UpdateCauHoi(data),
    onSuccess: (data) => {
      if (data.status === 200) {
        queryClient.invalidateQueries({ queryKey: ["cauHoi", idBaiThi] });
        setModalTracNghiemVisible(false);
      }
    },
    onError: (error) => {
      toast.error("Có lỗi xảy ra khi cập nhật câu hỏi");
      console.error("Error creating assignment:", error);
    },
  });

  const createDapAnTracNghiem = useMutation({
    mutationFn: (data: Interface.CreatDapAnTracNghiem[]) =>
      cauHoiService.InsertCauHoiTracNghiem(data),
    onSuccess: (data) => {
      if (data.data) {
        queryClient.invalidateQueries({ queryKey: ["cauHoi", idBaiThi] });
        toast.success("Đáp án đã được tạo thành công");
      }
    },
    onError: (error) => {
      toast.error("Có lỗi xảy ra khi tạo câu hỏi");
      console.error("Error creating assignment:", error);
    },
  });

  const createCauHoiCode = useMutation({
    mutationFn: (data: Interface.CreateCauHoiCode) =>
      cauHoiService.InsertCauHoiCode(data),
    onSuccess: (data) => {
      if (data.data) {
        queryClient.invalidateQueries({ queryKey: ["cauHoi", idBaiThi] });
        toast.success("Câu hỏi code đã được tạo thành công");
      }
    },
    onError: (error) => {
      toast.error("Có lỗi xảy ra khi tạo câu hỏi code");
      console.error("Error creating code question:", error);
    },
  });

  const handleContinue = async () => {
    const values = await form.validateFields();
    const apiData: Interface.CreateCauHoi = {
      idBaiThi: idBaiThi ? Number(idBaiThi) : undefined,
      idLoaiCauHoi: values.id_LoaiCauHoi,
      diem: values.score,
      mucDo: values.difficulty,
    };

    await createCauHoi.mutateAsync(apiData);
  };

  // lưu đáp án trắc nghiệm
  const handleSaveQuestion = async (values: any) => {
    if (!idCauHoi) {
      toast.error("Câu hỏi không tồn tại");
      return;
    }
    await updateCauHoi.mutateAsync({
      cauHoi: values.content,
      idCauHoi: idCauHoi,
    });

    const mappedData: Interface.CreatDapAnTracNghiem[] = values.options.map(
      (opt: any) => ({
        idCauHoi: idCauHoi, // truyền idCauHoi bạn có
        ma: opt.label, // A, B, C, D
        cauHoiDapAn: opt.content, // hoặc bỏ nếu không dùng
        isDung: opt.label === values.correctAnswer ? true : false,
      })
    );
    await createDapAnTracNghiem.mutate(mappedData);
  };

  // lưu câu hỏi code
  const handleSaveCodeQuestion = async (values: any) => {
    if (!idCauHoi) {
      toast.error("Câu hỏi không tồn tại");
      return;
    }
    try {
      // Cập nhật nội dung câu hỏi
      await updateCauHoi.mutateAsync({
        cauHoi: values.content,
        idCauHoi: idCauHoi,
      });

      // Lưu code mẫu và ngôn ngữ
      if (values.codeSample || values.language) {
        await createCauHoiCode.mutateAsync({
          idCauHoi: idCauHoi,
          codeMau: values.codeSample || "",
          ngonNgu: values.language || "javascript",
        });
      }

      setModalCodeVisible(false);
    } catch (error) {
      toast.error("Có lỗi xảy ra khi lưu câu hỏi code");
    }
  };

  return (
    <div className="lg:col-span-1">
      <ToastContainer />
      <Card
        title={<span className="text-[#1e3a8a] font-bold">Câu hỏi</span>}
        className="!shadow-xl !border-none !rounded-2xl !sticky !top-4"
      >
        <Form.Item
          label={
            <span className="font-semibold text-gray-700">Loại câu hỏi</span>
          }
          name="id_LoaiCauHoi"
          rules={[{ required: true, message: "Vui lòng chọn loại câu hỏi! " }]}
        >
          <Select
            placeholder="Chọn loại câu hỏi"
            loading={isLoading}
            className="w-full "
          >
            {loaiCauHoiData?.data?.map((item: any) => (
              <Select.Option
                key={item.id_LoaiCauHoi}
                value={item.id_LoaiCauHoi}
              >
                {item.tenLoaiCauHoi}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          label={
            <span className="font-semibold text-gray-700">Mức độ khó</span>
          }
          name="difficulty"
          initialValue="Dễ"
        >
          <Select
            className="w-full "
            options={[
              {
                value: "Dễ",
                label: <span className="text-green-600 font-medium">Dễ</span>,
              },
              {
                value: "Trung bình",
                label: (
                  <span className="text-yellow-600 font-medium">
                    Trung bình
                  </span>
                ),
              },
              {
                value: "Khó",
                label: <span className="text-red-600 font-medium">Khó</span>,
              },
            ]}
          />
        </Form.Item>

        <Form.Item
          label={<span className="font-semibold text-gray-700">Điểm số</span>}
          name="score"
          initialValue={1}
        >
          <InputNumber
            min={0}
            className="w-full !rounded-xl !h-10 !flex !items-center !border-gray-200"
          />
        </Form.Item>

        <Divider className="my-4" />

        <div className="flex gap-3 mt-6">
          <Button
            loading={createCauHoi.isPending}
            type="primary"
            onClick={handleContinue}
            icon={<SaveOutlined />}
            size="large"
            className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 !border-none !shadow-lg !shadow-cyan-200/50 !rounded-xl !h-11 font-bold"
          >
            Tiếp tục
          </Button>
        </div>
      </Card>
      <ModalTracNghiem
        open={modalTracNghiemVisible}
        onCancel={() => setModalTracNghiemVisible(false)}
        onOk={handleSaveQuestion}
      />
      <ModalCode
        open={modalCodeVisible}
        onCancel={() => setModalCodeVisible(false)}
        onOk={handleSaveCodeQuestion}
      />
    </div>
  );
};

export default SettingCauHoi;
