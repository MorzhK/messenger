import {IMessage} from "../../features/appSlice.ts";
import {List} from "antd";
import MessageItem from '../MessageItem/MessageItem.tsx'

interface IProps {
    messages: IMessage[],
    loading: boolean,
    error: string | null
}

const MessagesList = (props: IProps) => {
    return (
        <List dataSource={props.messages}
              renderItem={(message: IMessage) => (<List.Item key={message.id}>
                  <MessageItem message={message}/>
              </List.Item>)}>

        </List>
    )
}

export default MessagesList