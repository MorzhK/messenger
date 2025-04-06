import {IMessage} from "../../features/appSlice.ts";
import {Card} from "antd";
import Paragraph from "antd/es/skeleton/Paragraph";

interface IProps {
    message: IMessage
}

const MessageItem = (props: IProps) => {
    return (
        <Card style={{marginBottom: 16, borderRadius: 8}}>
            <div style={{display: "flex", justifyContent: 'space-between', marginBottom: 8}}>
                <Text strong>{props.message.author || "Anonymous"}</Text>
                <Text type='secondary'>
                    {new Date(props.message.createdAt).toLocaleDateString()}
                </Text>
            </div>
            <Paragraph>
                {props.message.message}
            </Paragraph>
            <div>
                <Image src={props.message.image} style={{maxWidth: '100%', borderRadius: 8, maxHeight: 200}}/>
            </div>
        </Card>
    )
}
export default MessageItem