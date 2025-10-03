import { useEffect, useState } from "react"
import { URL_WEB} from "../../constants"
import axios from "axios"

function GetAPIOrder(refresh) {
    const [Order, setOrder] = useState([])
    const [loading, setLoading] = useState(true)
    const token = localStorage.getItem('tokenAdmin')
    console.log('token Admin', token)
    useEffect(() => {
        const FetchOrder = async () => {
            try {
                const response = await axios.get(`${URL_WEB}/order/all`, {
                    headers: {Authorization: `Bearer ${token}`}
                })
                setOrder(response.data.data)
                console.log('Ordersssss',response.data.data)
                setLoading(false)
            } catch(err) {
                setLoading(false)
                console.log('err at Fetch Order', err)
            }
        }
        FetchOrder()
    }, [refresh]) // <-- add refresh here
    return {Order, loading}
}
export default GetAPIOrder