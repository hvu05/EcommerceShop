import Address from "../../../components/User/Address/AddAddress"
import GetAddress from "../../../components/User/Address/GetAddress"

function AddressUser(props) {
    console.log('id', props.userId)
    return (
        <>
            <GetAddress userId={props.userId} mes={props.mes} onSuccess={props.onSuccess}/>
            <Address userId={props.userId} onSuccess={props.onSuccess}/>
            
        </>
    )
}
export default AddressUser