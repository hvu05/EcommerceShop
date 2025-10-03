import { useEffect, useState } from "react"
import axios from "axios"
import { URL_WEB } from "../../constants"
import './User.scss'
import MenuProduct from "../../components/User/Menu"
import { useLocation, useNavigate } from "react-router-dom"
import '../../style/components/_button.scss';
import Information from "./Infomation"
import MyOrders from "./MyOrders"
import LoyaltyProgram from "./LoyaltyProgram"
import WarrantyInfo from "./WarrantyInfo"
import AddressUser from "./Address-User"
import GetUserMe from '../../func/fetchAPI/GetUserMe'
import ChangePassword from "./ChangePassword"

function User() {
    //=====================================================
    const [refresh, SetRefresh] = useState(true)
    const { UserMe, loading } = GetUserMe(refresh)
    const [user, setUser] = useState(UserMe)
    //=====================================================

    // const [user, setUser] = useState(null)
    const [reload, setReload] = useState(0)
    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const location = useLocation()
    const [mes, setMes] = useState('')

    const [currentComponent, setCurrentComponent] = useState(location.state && location.state.mess)

    useEffect(() => {
        setUser(UserMe)
    }, [UserMe])

    useEffect(() => {
        if (location.state && location.state.mess) {
            setMes(location.state.mess);
        }
    })
    // const getUser = async () => {
    //     try {
    //         const response = await axios.get(`${URL_WEB}/user/me`, {
    //             headers: { Authorization: `Bearer ${token}` }
    //         })
    //         console.log('res user', response.data.data)
    //         setUser(response.data.data)
    //     } catch {
    //         console.log('err at User')
    //     }
    // }
    // useEffect(() => {
    //     getUser()
    // }, [mes, reload])

    const renderComponent = () => {
        switch (currentComponent) {
            case 'information':
                return user && <Information users={user} onSuccess={() => SetRefresh(!refresh)} />
            case 'orders':
                return <MyOrders />
            case 'loyalty':
                return <LoyaltyProgram />
            case 'addresses':
                return user && <AddressUser userId={user.id} mes={mes} onSuccess={() => SetRefresh(!refresh)} />
            case 'warranty':
                return <WarrantyInfo />
            case 'changepassword':
                return <ChangePassword user={user} onSuccess={() => SetRefresh(!refresh)}/>
            default:
                return user && <Information users={user} />
        }
    }

    return (
        <div className="user">
            <MenuProduct />
            <div className="user-page">
                <aside className="sidebar">
                    <div className="menu-side">
                        <div
                            className={currentComponent === 'information' ? 'active' : ''}
                            onClick={() => setCurrentComponent('information')}
                        >
                            <i className="fa-solid fa-user" style={{ paddingRight: '10px' }}></i> My Information
                        </div>
                        <div
                            className={currentComponent === 'orders' ? 'active' : ''}
                            onClick={() => setCurrentComponent('orders')}
                        >
                            <i className="fa-solid fa-truck-fast" style={{ paddingRight: '10px' }}></i> My Orders
                        </div>
                        <div
                            className={currentComponent === 'services' ? 'active' : ''}
                            onClick={() => setCurrentComponent('services')}
                        >
                            <i className="fa-solid fa-credit-card" style={{ paddingRight: '10px' }}></i> Paid Services
                        </div>
                        <div
                            className={currentComponent === 'loyalty' ? 'active' : ''}
                            onClick={() => setCurrentComponent('loyalty')}
                        >
                            <i className="fa-solid fa-gift" style={{ paddingRight: '10px' }}></i> Loyalty Program
                        </div>
                        <div
                            className={currentComponent === 'addresses' ? 'active' : ''}
                            onClick={() => setCurrentComponent('addresses')}
                        >
                            <i className="fa-solid fa-location-dot" style={{ paddingRight: '10px' }}></i>Shipping Addresses
                        </div>
                        <div
                            className={currentComponent === 'warranty' ? 'active' : ''}
                            onClick={() => setCurrentComponent('warranty')}
                        >
                            <i className="fa-solid fa-medal" style={{ paddingRight: '10px' }}></i>Warranty Info
                        </div>
                        <div
                            className={currentComponent === 'changepassword' ? 'active' : ''}
                            onClick={() => setCurrentComponent('changepassword')}
                        >
                            <i className="fa-solid fa-lock" style={{ paddingRight: '10px' }}></i>Change password
                        </div>
                        <div onClick={() => navigate('/')}>
                            <i className="fa-solid fa-right-from-bracket" style={{ paddingRight: '10px' }}></i> Log Out
                        </div>
                    </div>
                </aside>

                <main className="main-content">
                    {renderComponent()}
                    {/* {currentComponent === 'information' && <button className="btn btn--primary">Edit Information</button>} */}
                </main>
            </div>
        </div>
    )
}
export default User