import axios from "axios"
import { useEffect, useState } from "react"
import { URL_WEB } from "../../../../constants"
import { message } from "antd"
import PutAddress from "../PutAddress"
import './GetAddress.scss'

function GetAddress(props) {
    const userId = props.userId
    const mes = props.mes
    const token = localStorage.getItem('token')
    const [ListAddress, setListAddress] = useState(null)
    const [editingAddress, setEditingAddress] = useState(null);
    const [addressId, setAddressId] = useState('')

    const refetchAddresses = async () => {
        try {
            const response = await axios.get(`${URL_WEB}/user/${userId}/address`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setListAddress(response.data.data)
            console.log('get address', response.data.data)
        } catch {
            message.error('err at get address')
        }
    };
    const handleCloseEdit = () => {
        setEditingAddress(null);
        setAddressId('');
    };
    useEffect(() => {
        refetchAddresses();
    }, [mes, userId, props.onSuccess]);

    const HandleEditAddress = (item) => {
        setEditingAddress(item)
        setAddressId(item.id)
        console.log('item in handle edit address', item)
    }

    const handleDeleteAddress = async (addressId) => {
        try {
            await axios.delete(`${URL_WEB}/user/${userId}/address/${addressId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            message.success('Xóa địa chỉ thành công');
            // Refetch lại danh sách địa chỉ sau khi xóa
            refetchAddresses();
        } catch {
            message.error('Xóa địa chỉ thất bại');
        }
    };
    return (
        <>
            <div className="get-address">GetAddress</div>
            {/*  
             When click Edit Address, send to props include (
                props_1: item (data of each element in array)
                props_2: user_Id   
             )
            */}
            {ListAddress &&
                <div className="get-address-container">

                    {ListAddress.map((item, index) => (
                        <div className="get-address" key={index}>
                            <div><i className="fa-solid fa-house"></i></div>

                            <div>
                                <div>{item.receiverName}</div>
                                <div>{item.info}, {item.ward}, {item.district}, {item.province}</div>
                            </div>

                            <div >
                                <span className="default-address">
                                    {item.isDefault ? 'Default' : 'Not Default'}
                                </span>
                                <div className="btn--edit">
                                    <button onClick={() => HandleEditAddress(item)}>
                                        Edit
                                    </button>
                                </div>
                                <div className="btn--remove">
                                    <button onClick={() => handleDeleteAddress(item.id)}>
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            }
            {editingAddress && (
                <>
                    <PutAddress userId={userId} addressId={addressId} item={editingAddress} onSuccess={refetchAddresses} onClose={handleCloseEdit} />
                    {/* <button>dong</button> */}
                </>
            )}
        </>
    )
}
export default GetAddress