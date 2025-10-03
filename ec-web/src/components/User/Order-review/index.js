import { useLocation, useNavigate } from "react-router-dom"
import useFetchAPIAddressDefault from "../../../func/fetchAPI/useFetchAPIAddressDefault"
import { Checkbox } from "antd"
import axios from "axios"
import { URL_WEB } from "../../../constants"
import { useState } from "react"

function OrderReivew() {
    const address = useFetchAPIAddressDefault()
    const location = useLocation()
    const ListItem = location.state || {}
    const navigate = useNavigate()
    const token = localStorage.getItem('token')
    const [orderId, setOrderId] = useState('')

    const handleCheckout = async () => {
        const items = ListItem.listItem.map((entry) => ({
            detailId: entry.detail.id,
            num: entry.num,
            imageUrl: entry.item.imageUrl,
            name: entry.item.name,
        }))

        console.log('items', items)
        const shippingAddress = { ...address.addressDefault }
        delete shippingAddress.id
        console.log('shippingAddress', shippingAddress)
        try {
            const response = await axios.post(`${URL_WEB}/order`, {
                items: items,
                shippingAddress: shippingAddress,
                paymentMethod: "CASH",
                note: ""
            }, {
                headers: {Authorization: `Bearer ${token}`}
            })
            console.log('res in Order-review', response.data.data)
            // navigate('/order', { state: { orderId: response.data.data.id} })
            localStorage.setItem('orderId', response.data.data.id)
            navigate('/user', {state: {mess: 'orders'}})
        } catch(err) {
            console.error('Lỗi gọi API:', err.response?.data || err.message)
        }
    }
    return (
        <>
            <div className="cart-layout">
                <div className="cart-main">

                    <div className="cart-left">
                        {ListItem && ListItem.listItem.length > 0 ? (
                            ListItem.listItem.map((item, index) => (
                                <div className="cart-card" key={index}>
                                    <div className="cart-card__img">
                                        <img src={item.item.imageUrl} alt={item.item.name} />
                                    </div>
                                    <div className="cart-card__info">
                                        <div className="cart-card__name">{item.item.name}</div>
                                        <div className="cart-card__color">
                                            <span>{item.detail.info}</span>
                                        </div>
                                    </div>
                                    <div className="cart-card__price">{item.detail.price.toLocaleString('en-US')} đ</div>
                                    <div className="cart-card__qty">
                                        quantity: {item.num}
                                    </div>
                                    <div className="cart-card__total">{(item.detail.price * item.num).toLocaleString('en-US')} đ</div>
                                </div>
                            ))
                        ) : (
                            <div className="cart-empty">
                                <div className="empty-icon"></div>
                                <div className="empty-text">Your cart is empty</div>
                                <div className="empty-subtext">Add products to your cart to start shopping</div>
                            </div>
                        )}
                    </div>
                    <div className="cart-right">
                        <div className="cart-summary" style={{ marginBottom: '20px' }}>
                            <div className="summary-header">
                                <h3>Payment</h3>
                            </div>
                            <div className="summary-item">
                                CASH
                                <Checkbox
                                    checked={true}
                                />
                            </div>
                        </div>
                        <div className="cart-summary">
                            <div className="summary-header">
                                <h3>Order Summary</h3>
                            </div>
                            <div className="summary-item">
                                <span className="label">Total</span>
                            </div>

                            <button className="checkout-btn" onClick={handleCheckout} disabled={!ListItem || ListItem.length === 0}>
                                Checkout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default OrderReivew