import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { URL_WEB } from '../../../constants';
import './MyOrders.scss';
import { useLocation } from 'react-router-dom';
import MenuProduct from '../../../components/User/Menu'

function MyOrders() {
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem('token');
    const location = useLocation()
    const orderId = localStorage.getItem('orderId')
    const [ListOrder, setListOrder] = useState(null)
    console.log('order ID:', orderId)
    useEffect(() => {
        const HandleOrder = async () => {
            try {
                const response = await axios.get(`${URL_WEB}/order/${orderId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                console.log('res in my order', response.data.data)
                setListOrder(response.data.data)
                // ! I get success -> draw UI based to 'response.data.data'
            } catch (err) {
                console.log('err at My order', err)
            }
        }
        HandleOrder()
    }, [])
    return (
        <>
            {/* <MenuProduct /> */}
            <div className="my-orders">
                <h2 className='text-center'>My Orders</h2>
                <div >
                    <div className='container'>
                        {/* Header Row */}
                        <div className='row justify-content-center border row-order font-weight-bold' style={{ backgroundColor: '#f8f9fa' }}>
                            <div className='col-1'>ID</div>
                            <div className='col-3'>Name</div>
                            <div className='col-2'>Info</div>
                            <div className='col-1'>Price</div>
                            <div className='col-1'>Quantity</div>
                            <div className='col-2'>Total</div>
                            <div className='col-2'></div>
                        </div>
                        {/* Data Rows */}
                        {ListOrder && ListOrder.orderItems && ListOrder.orderItems.map((item, index) => (
                            <div className='row justify-content-center border row-order'>
                                <div className='col-1'>{item.item.id}</div>
                                <div className='col-3'>Name</div>
                                <div className='col-2'>{item.item.info}</div>
                                <div className='col-1'>{item.item.price}</div>
                                <div className='col-1'>{item.item.quantity}</div>
                                <div className='col-2'>{item.item.price * item.item.quantity}</div>
                                <div className='col-2'>
                                    {ListOrder.status === 'PENDING' && (
                                        <button type="button" className="btn btn-warning">Pending</button>
                                    )}
                                    {ListOrder.status === 'CONFIRMED' && (
                                        <button type="button" className="btn btn-info">Confirmed</button>
                                    )}
                                    {ListOrder.status === 'SHIPPED' && (
                                        <button type="button" className="btn btn-primary">Shipped</button>
                                    )}
                                    {ListOrder.status === 'DELIVERED' && (
                                        <button type="button" className="btn btn-success">Delivered</button>
                                    )}
                                    {ListOrder.status === 'CANCELLED' && (
                                        <button type="button" className="btn btn-danger">Cancelled</button>
                                    )}
                                </div>

                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default MyOrders; 