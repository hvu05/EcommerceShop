import { useEffect, useState } from "react"
import { URL_CART} from "../../constants"
import axios from "axios"

function GetAPIcart(refresh) {
    const [cart, setCart] = useState([])
    const [loading, setLoading] = useState(true)
    const token = localStorage.getItem('token')

    useEffect(() => {
        const FetchCart = async () => {
            try {
                const response = await axios.get(URL_CART, {
                    headers: {Authorization: `Bearer ${token}`}
                })
                setCart(response.data.data.cartItems)
                setLoading(false)
            } catch(err) {
                setLoading(false)
            }
        }
        FetchCart()
    }, [refresh]) // <-- add refresh here
    return {cart, loading}
}
export default GetAPIcart