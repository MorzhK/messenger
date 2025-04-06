import { Col, Divider, Layout, Row } from "antd";
import MessagesList from "../MessagesList/MessagesList.tsx";
import InputForm from "../InputForm/InputForm.tsx";
import { useDispatch } from "react-redux";
import { useAppSelector } from "../../app/hooks.ts";
import { useEffect } from "react";
import { fetchMessages, sendMessages } from "../../features/appSlice.ts";

const { Content } = Layout;

const Messenger = () => {
    const dispatch = useDispatch();
    const { messages, loading, error } = useAppSelector(state => state.app);

    useEffect(() => {
        dispatch(fetchMessages());
    }, [dispatch]);

    const handleSubmit = (formData: FormData) => {
        const author = formData.get('author')?.toString() || '';
        const message = formData.get('message')?.toString() || '';
        const image = formData.get('image');

        dispatch(sendMessages({ author, message, image: image as string | undefined }));
    };

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Content style={{ padding: '24px 0' }}>
                <Row justify="center">
                    <Col xs={24} sm={22} md={20} lg={18} xl={16}>
                        <div style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
                            <MessagesList
                                messages={messages}
                                loading={loading}
                                error={error}
                            />
                        </div>

                        <Divider />

                        <div style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
                            <InputForm onSubmit={handleSubmit} />
                        </div>
                    </Col>
                </Row>
            </Content>
        </Layout>
    );
};

export default Messenger;