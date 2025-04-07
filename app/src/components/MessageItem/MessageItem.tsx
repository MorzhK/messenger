import {IMessage} from "../../features/appSlice.ts";
import {Card, Typography, Image} from "antd";

const {Paragraph, Title} = Typography;

interface IProps {
    message: IMessage
}

const MessageItem = (props: IProps) => {
    return (
        <Card style={{marginBottom: 16, borderRadius: 8}}>
            <div style={{display: "flex", justifyContent: 'space-between', marginBottom: 8}}>
                <Title level={5}>{props.message.author || 'Anonymous'}</Title>
                <Typography.Text>
                    {new Date(props.message.dateTime).toLocaleDateString()}

                </Typography.Text>
            </div>
            <Paragraph>
                {props.message.message}
            </Paragraph>
            <div>
                {props.message.image && (<Image src={`http://localhost:8000${props.message.image}`} width={200}/>
                )}
            </div>
        </Card>
    )
}
export default MessageItem