import { useState, ChangeEvent, FormEvent } from "react";
import { Button, Input, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import TextArea from "antd/es/input/TextArea";
import type { RcFile } from "antd/es/upload";

interface IState {
    author: string;
    message: string;
    image: File | null;
}

interface IProps {
    onSubmit: (data: FormData) => void;
}

const InputForm = ({ onSubmit }: IProps) => {
    const [state, setState] = useState<IState>({
        author: '',
        message: '',
        image: null
    });

    const inputChangeHandler = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setState(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const fileChangeHandler = (info) => {
        const file = info.fileList[0]?.originFileObj as RcFile;
        setState(prev => ({
            ...prev,
            image: file || null
        }));
    };

    const submitFormHandler = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData();
        Object.keys(state).forEach((key) => {
            const value = state[key as keyof IState];
            if (value) {
                formData.append(key, value);
            }
        });
        onSubmit(formData);
        console.log(state)
        setState({ author: '', message: '', image: null });
    };

    return (
        <form onSubmit={submitFormHandler} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Input
                placeholder="Name"
                name="author"
                value={state.author}
                onChange={inputChangeHandler}
            />
            <TextArea
                required
                placeholder="Message"
                name="message"
                rows={4}
                value={state.message}
                onChange={inputChangeHandler}
            />
            <Upload
                beforeUpload={() => false}
                onChange={fileChangeHandler}
                maxCount={1}
                fileList={state.image ? [{
                    uid: '-1',
                    name: state.image.name,
                    status: 'done'
                }] : []}
            >
                <Button>Browse</Button>
            </Upload>
            <Button type="primary" htmlType="submit">Send</Button>
        </form>
    );
};

export default InputForm;