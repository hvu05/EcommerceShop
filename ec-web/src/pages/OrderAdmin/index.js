import { useEffect, useState } from "react"
import GetAPIOrder from "../../func/fetchAPI/GetAPIOrder"
import axios from "axios"
import { URL_WEB } from "../../constants"
import BackButton from "../../components/Back"

function OrderAdmin() {
    const [refresh, SetRefresh] = useState(true)
    const { Order, loading } = GetAPIOrder(refresh)
    const [OrderList, setOrderList] = useState(Order)
    const token = localStorage.getItem('tokenAdmin')

    useEffect(() => {
        setOrderList(Order)
    }, [Order])


    const HandleChangeStatus = async (orderId, status) => {
        try {
            const response = await axios.patch(`${URL_WEB}/order/${orderId}/update-status`, {
                status: status
            }, {
                headers: { Authorization: `Bearer ${token}` }
            })
            console.log('res in HandleCancel', response)
            SetRefresh(!refresh)
        } catch {
            console.log('err at HandleCancel')
        }
    }
    return (
        <>
            {/* <BackButton /> */}
            <h2>List All order</h2>
            {OrderList && OrderList.map((items, index) => (
                items.orderItems.length > 0 && <div className="container" style={{ marginTop: '40px' }} key={index}>
                    <div>createdAt: {items.createdAt}</div>
                    <div>User id: {items.userId}</div>
                    <div style={{ fontWeight: 'bold' }}>Order Id: {items.id}</div>
                    <div style={{ display: 'flex' }}>
                        <button onClick={() => HandleChangeStatus(items.id, 'CANCELLED')} type="button" className="btn btn-danger">CANCEL</button>
                        <button onClick={() => HandleChangeStatus(items.id, 'CONFIRMED')} type="button" className="btn btn-outline-success">CONFIRM</button>
                        <button onClick={() => HandleChangeStatus(items.id, 'SHIPPED')} type="button" className="btn btn-outline-primary">SHIPPED</button>
                        <button onClick={() => HandleChangeStatus(items.id, 'DELIVERED')} type="button" className="btn btn-outline-secondary">DELIVERED</button>
                    </div>
                    {items.orderItems.length > 0 && items.orderItems.map((item, idx) => (
                        <div className="row border border-2 row-order" key={idx}>
                            <div className='col-3'>Name</div>
                            <div className='col-2'>{item.item.info}</div>
                            <div className='col-1'>{item.item.price}</div>
                            <div className='col-1'>{item.item.quantity}</div>
                            <div className='col-2'>{item.item.price * item.item.quantity}</div>
                            <div
                                className='col-3'
                                style={{fontWeight: 'bold',
                                    color:
                                        items.status === 'CANCELLED' ? 'red' :
                                        items.status === 'CONFIRMED' ? 'green' :
                                        items.status === 'SHIPPED' ? 'blue' :
                                        items.status === 'DELIVERED' ? 'black' :
                                        items.status === 'PENDING' ? 'red' : 
                                        'black'
                                }}
                            >
                                {items.status}
                            </div>
                        </div>
                    ))}
                </div>
            ))}
        </>
    )
}
export default OrderAdmin