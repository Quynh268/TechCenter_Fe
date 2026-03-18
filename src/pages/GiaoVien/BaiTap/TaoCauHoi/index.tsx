import {
    Form
} from 'antd';
import HeaderCauHoi from './HeaderCauHoi';
import SettingCauHoi from './SettingCauHoi';
import DanhSachCauHoi from './DanhSachCauHoi';



const TaoCauHoi = () => {

    const onFinish = (values: any) => {
        console.log('Success:', values);
        // Transform data if needed before sending to API
    };

    return (
        <div className="max-w-full p-4">
            {/* Header */}
            <HeaderCauHoi />

            <Form
                layout="vertical"
                onFinish={onFinish}
                initialValues={{ difficulty: 'Dễ', score: 1 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
                <div className="lg:col-span-2 space-y-6">
                    <DanhSachCauHoi />
                </div>

                <SettingCauHoi />
            </Form>
        </div>
    );
};

export default TaoCauHoi;
