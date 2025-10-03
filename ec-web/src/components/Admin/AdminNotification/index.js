import { useEffect, useState } from 'react';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import { URL_WEB } from '../../../constants';

function AdminNotification() {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const socket = new SockJS(`${URL_WEB}/ws`);
        const stompClient = new Client({
            webSocketFactory: () => socket,
            onConnect: () => {
                console.log("Connect success webSocket");

                stompClient.subscribe('/topic/admin', (message) => {
                    const content = message.body;
                    console.log("Thông báo mới:", content);

                    // Thêm thông báo mới vào danh sách
                    setNotifications(prev => [...prev, content]);
                });
            },
            onStompError: (frame) => {
                console.error("STOMP error", frame);
            }
        });

        stompClient.activate();

        return () => {
            stompClient.deactivate();
        }
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h2>🔔 Thông báo mới</h2>
            {notifications.length === 0 && <p>Không có thông báo nào.</p>}
            <ul>
                {notifications.map((note, index) => (
                    <li key={index} style={{ 
                        background: '#d1ecf1', 
                        padding: '10px', 
                        marginBottom: '10px', 
                        border: '1px solid #bee5eb', 
                        borderRadius: '5px' 
                    }}>
                        {note}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default AdminNotification;
