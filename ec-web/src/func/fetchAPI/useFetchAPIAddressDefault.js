import axios from "axios"
import { useEffect, useState } from "react"
import { URL_WEB } from "../../constants"
import { message } from "antd"
import { useNavigate } from "react-router-dom"

function useFetchAPIAddressDefault(props) {
    const userId = '298cc152-2683-4abb-90ab-7194e1282247'
    const token = localStorage.getItem('token')
    const [addressDefault, setAddressDefault] = useState({})
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        const CallAddress = async() => {
            try {
                const response = await axios.get(`${URL_WEB}/user/${userId}/address`, {
                    headers: {Authorization: `Bearer ${token}`}
                })
                // console.log('res in useFetchAPIAddressDefault', response.data.data)
                const result = response.data.data.find(item => item.isDefault === true)
                // if(result == undefined) {
                //     navigate('/user', {state: {mess: 'addresses'}})
                //     message.warning('You need to add an address')
                //     return
                // }
                setAddressDefault(result)
                // console.log('under', result)
                setLoading(false)
            } catch {
                message.error('err in useFetchAPIAddressDefault')
                setLoading(false)
            }
        }
        CallAddress()
    }, [])
    return {addressDefault, loading}
}
export default useFetchAPIAddressDefault