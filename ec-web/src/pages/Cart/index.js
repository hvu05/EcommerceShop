// File Cart.js
import axios from 'axios'
import MenuProduct from '../../components/User/Menu'
import GetAPIcart from '../../func/fetchAPI/GetAPICart'
import './Cart.scss'
import { URL_WEB } from '../../constants'
import { useEffect, useState } from 'react'
import { message } from 'antd'
import { Checkbox } from 'antd'
import { useNavigate } from 'react-router-dom'

function Cart() {
    //=====================================================
    const [refresh, SetRefresh] = useState(true)
    const { cart, loading } = GetAPIcart(refresh)
    const [cartList, setCartList] = useState(cart)
    //=====================================================

    const [selectedItems, setSelectedItems] = useState([])
    const [warrantyOptions, setWarrantyOptions] = useState({})
    const navigate = useNavigate()
    const token = localStorage.getItem('token')
    // console.log('cart', cartList)

    useEffect(() => {
        setCartList(cart)
    }, [cart])

    useEffect(() => {
        console.log('Selected items:', selectedItems)
    }, [selectedItems])

    const HandleDeleteProductInCart = async (item) => {
        const detailId = item.detail.id

        try {
            await axios.delete(`${URL_WEB}/cart-item/${detailId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            // setCartList(items => items.filter(item => item.detail.id !== detailId))
            SetRefresh(!refresh)
            message.success('Change detail success')
        }
        catch {
            message.error('Delete detail error')
        }
    }

    const handleCheckout = () => {
        navigate('/order-review', {state: {listItem: selectedItems}})
    }

    const HandlePutInfo = async (infoDetail, item, numDetail = item.num) => {
        console.log('item', item)
        const listDetail = item.item.productDetail
        const oldId = item.detail.id
        const newId = listDetail.find(item => item.info === infoDetail).id
        // const num = item.num

        try {
            const response = await axios.put(`${URL_WEB}/cart-item/${oldId}`, {
                detailId: newId,
                num: numDetail
            }, {
                headers: { Authorization: `Bearer ${token}` }
            })
            message.success('Change detail success')
            SetRefresh(!refresh)

        } catch {
            message.error('Change detail error')
        }
        // message.info('Change info feature is under development')
    }
    // Chọn/bỏ chọn sản phẩm
    const handleSelectItem = (item) => {
        setSelectedItems((prev) => {
            const exists = prev.some((selected) => selected.detail.id === item.detail.id)
            if (exists) {
                return prev.filter((selected) => selected.detail.id !== item.detail.id)
            } else {
                return [...prev, item]
            }
        })
    }
    return (
        <>
            <MenuProduct />
            <div className="cart-layout">
                <div className="cart-main">
                    <div className="cart-left">
                        {cartList && cartList.length > 0 ? (
                            cartList.map((item, index) => (
                                <div className="cart-card" key={index}>
                                    <div className="cart-card__select">
                                        <Checkbox
                                            checked={selectedItems.some((selected) => selected.detail.id === item.detail.id)}
                                            onChange={() => handleSelectItem(item)}
                                        />
                                    </div>
                                    <div className="cart-card__img">
                                        <img src={item.item.imageUrl} alt={item.item.name} />
                                    </div>
                                    <div className="cart-card__info">
                                        <div className="cart-card__name">{item.item.name}</div>
                                        <div className="cart-card__color">
                                            <span>Color:</span>
                                            <select
                                                value={item.detail.info}
                                                onChange={(e) => HandlePutInfo(e.target.value, item)}
                                            >
                                                {item.item.productDetail && item.item.productDetail.map((detail) => (
                                                    <option key={detail.id}>{detail.info}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="cart-card__price">{item.detail.price.toLocaleString('en-US')} đ</div>
                                    <div className="cart-card__qty">
                                        <input
                                            className="qty-input"
                                            value={item.num}
                                            max={item.detail.quantity}
                                            type='number'
                                            onChange={(e) => HandlePutInfo(item.detail.info, item, e.target.value)}
                                        />
                                    </div>
                                    <div className="cart-card__total">{(item.detail.price * item.num).toLocaleString('en-US')} đ</div>
                                    <div className="cart-card__remove">
                                        <button
                                            className="cart-page__remove-btn"
                                            onClick={() => HandleDeleteProductInCart(item)}
                                            title="Remove product"
                                        >
                                            ✕
                                        </button>
                                    </div>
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
                        <div className="cart-summary">
                            <div className="summary-header">
                                <h3>Order Summary</h3>
                            </div>
                            <div className="summary-item">
                                <span className="label">Total</span>
                                <span className="value">{cartList ? cartList.reduce((acc, item) => acc + item.detail.price * item.num, 0).toLocaleString('en-US') : 0} đ</span>
                            </div>

                            <button className="checkout-btn" onClick={handleCheckout} disabled={!selectedItems || selectedItems.length === 0}>
                                Confirm order
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Cart