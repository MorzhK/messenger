import {Request, Response, Router} from "express";
import path from "path";
import * as fs from "fs";
import multer from "multer";
import {randomUUID} from "node:crypto";

export interface IMessage {
    id: string,
    author?: string,
    message: string,
    dateTime: string,
    image?: string | undefined
}

export const router = Router();

const messageDir = path.join(__dirname, "../messages");
const uploadsDir = path.join(__dirname, '../uploads')
const messagesFile = path.join(messageDir, "messages.json");

if (!fs.existsSync(messageDir)) {
    fs.mkdirSync(messageDir);
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, callback) => {
        callback(null, randomUUID() + path.extname(file.originalname));
    },
});

const upload = multer({storage})
const readMessages = (): IMessage[] => {
    try {
        const data = fs.readFileSync(messagesFile, "utf-8");
        return data ? JSON.parse(data) : [];
    } catch (error) {
        return [];
    }
};

const writeMessage = (messages: IMessage[]) => {
    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));
};

router.post("/", upload.single('image'), (req: Request, res: Response) => {
    const {message, author} = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : undefined
    if (!message?.trim()) {
        res.status(400).send({error: "Message must be present in the request"});
    } else {
        const messages = readMessages();
        const newMessage = {
            id: Date.now().toString(),
            author,
            message,
            dateTime: new Date().toISOString(),
            image: imagePath
        };
        messages.push(newMessage)
        writeMessage(messages)
        res.status(201).json(newMessage);
    }


});

router.get('/', (req: Request, res: Response) => {
    console.log(res)
    const {datetime} = req.query
    const messages = readMessages()
    if (datetime) {
        const date = new Date(String(datetime))
        if (isNaN(date.getTime())) {
            res.status(400).send({error: 'Invalid datetime'})
        }
        const filteredMessages = messages.filter(message => new Date(message.dateTime) > date)
        res.json(filteredMessages)
    }
    res.json(messages.slice(-30))
})