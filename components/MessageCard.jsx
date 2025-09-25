"use client";

import deleteMessage from "@/app/actions/deleteMessage";
import markMessageAsRead from "@/app/actions/markMessageAsRead";
import { useGlobalContext } from "@/context/GlobalContext";
import { useState } from "react";
import { toast } from "react-toastify";

const MessageCard = ({ message }) => {
    const [isRead, setIsRead] = useState(message.read);
    const [isDeleted, setIsDeleted] = useState(false);
    const { setUnreadCount } = useGlobalContext();

    const handleReadClick = async () => {
        try {
            const read = await markMessageAsRead(message._id);
            setIsRead(read);
            setUnreadCount(prev => read ? prev - 1 : prev + 1);
            toast.success(`Marked as ${read ? "Read" : "New"}`)
        } catch (e) {
            toast.error('Failed to update message status')
        }
    };

    const handleDeleteClick = async () => {
        try {
            await deleteMessage(message._id);
            setIsDeleted(true);
            setUnreadCount(prev => isRead ? prev : prev - 1);
            toast.success('Message Deleted')
        } catch (error) {
            toast.error('Failed to delete message');
        }

    };

    if (isDeleted) return <p>Deleted Message</p>
    return (
        <div className="relative bg-white p-4 rounded-md shadow-md border border-gray-200">
            {!isRead && (
                <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-md">
                    New
                </div>
            )}
            <h2 className="text-xl mb-4">
                <span className="font-bold">Property Enquiry</span>{" "}
                {message.property.name}
            </h2>
            <p className="text-gray-700">{message.body}</p>

            <ul className="mt-4">
                <li>
                    <strong>Reply Email: </strong>{" "}
                    <a className="text-blue-500" href={`mailto:${message.email}`}>
                        {message.email}
                    </a>
                </li>

                <li>
                    <strong>Reply Phone: </strong>{" "}
                    <a className="text-blue-500" href={`tel:${message.phone}`}>
                        {message.phone}
                    </a>
                </li>

                <li>
                    <strong>Received: </strong>{" "}
                    {new Date(message.createdAt).toLocaleString()}
                </li>
            </ul>

            <button
                onClick={handleReadClick}
                className="mt-4 mr-3 bg-blue-500 text-white py-1 px-3 rounded-md"
            >
                {isRead ? "Mark as New" : " Mark As Read"}
            </button>

            <button
                onClick={handleDeleteClick}
                className="mt-4 bg-red-500 text-white py-1 px-3 rounded-md"
            >
                Delete
            </button>
        </div>
    );
};

export default MessageCard;
