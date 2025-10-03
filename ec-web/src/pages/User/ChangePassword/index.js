import axios from "axios"
import { useState } from "react"
import { URL_WEB } from "../../../constants"
import { message } from "antd"
import './ChangePassword.scss'

function ChangePassword(props) {
    const user = props.user
    console.log('user in Change pass', user.id)
    const token = localStorage.getItem('token')
    const [oldPassword, setOldPassword] = useState('')
    const [newPassword, SetNewPassword] = useState('')
    const [VaNewPassword, SetVaNewPassword] = useState('')

    const HandleSubmit = async (e) => {
        e.preventDefault()
        if (VaNewPassword !== newPassword) {
            message.error('Confirmation password does not match!')
            SetNewPassword('')
            SetVaNewPassword('')
            return
        }
        try {
            const response = await axios.put(`${URL_WEB}/user/${user.id}/password`, {
                oldPassword: oldPassword,
                newPassword: newPassword
            }, {
                headers: { Authorization: `Bearer ${token}` }
            })
            message.success('Password update successful!')
            setOldPassword('')
            SetNewPassword('')
            SetVaNewPassword('')
        } catch {
            message.error('Please try again!')
        }
    }
    return (
        <div className="changepassword-container">
            <h1>Change password <i className="fa-solid fa-unlock-keyhole"></i></h1>
            
            <div className="form-changepassword">
                <form onSubmit={HandleSubmit} >
                    <div>
                        <input
                            type="password"
                            value={oldPassword}
                            placeholder="Old password"
                            onChange={(e) => setOldPassword(e.target.value)}
                        />
                    </div>

                    <div>
                        <input
                            type="password"
                            value={newPassword}
                            placeholder="New password"
                            onChange={(e) => SetNewPassword(e.target.value)}
                        />
                    </div>
                    <div>
                        <input
                            type="password"
                            value={VaNewPassword}
                            placeholder="Validate New password"
                            onChange={(e) => SetVaNewPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn--primary">Submit</button>
                </form>
            </div>
        </div>
    )
}
export default ChangePassword