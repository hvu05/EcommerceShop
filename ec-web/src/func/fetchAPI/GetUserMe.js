import { useEffect, useState } from "react"
import {URL_USER_ME} from "../../constants"
import axios from "axios"

function GetUserMe(refresh) {
    const [UserMe, setUserMe] = useState([])
    const [loading, setLoading] = useState(true)
    const token = localStorage.getItem('token')

    useEffect(() => {
        console.log('hihihih')
        const FetchUserMe = async () => {
            try {
                const response = await axios.get(URL_USER_ME, {
                    headers: {Authorization: `Bearer ${token}`}
                })
                setUserMe(response.data.data)
                // console.log('me', response)
                setLoading(false)
            } catch(err) {
                setLoading(false)
            }
        }
        FetchUserMe()
    }, [refresh]) // <-- add refresh here
    return {UserMe, loading}
}
export default GetUserMe