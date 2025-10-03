import { useEffect, useState } from "react"
import GetAPIProductAdmin from "../../../func/fetchAPI/GetAPIProductAdmin"
import Item from "antd/es/list/Item"

function ListProduct() {
    const [refresh, setRefresh] = useState(true)
    const { product, loading } = GetAPIProductAdmin(refresh)
    const [listProd, setListProd] = useState(product)

    const [mouse, setMouse] = useState(false)
    useEffect(() => {
        setListProd(product)
    }, [product])

    console.log('list prod', listProd)
    return (
        <>
            <h2>List product</h2>
            <div className="container">

                <div className="row">
                    <div className="col-2">IMAGE</div>
                    <div className="col-2">ID</div>
                    <div className="col-2">CATEGORY</div>
                    <div className="col-2">NAME</div>
                    <div className="col-2">PRICE</div>
                </div>
                {listProd && listProd.data && listProd.data.map((item, index) => (
                    <div className="row border border-2 row-order" key={index}>
                        <div className="col-2" title={item.description}>
                            <img style={{ height: '90px', padding: '10px 10px' }} src={item.imageUrl} alt="image" />
                        </div>
                        <div className="col-2">{item.id}</div>
                        <div className="col-2">{item.category}</div>
                        <div className="col-2">{item.name}</div>
                        <div className="col-2">{item.minPrice}</div>
                        {/* <div className="col-2" onMouseEnter={() => setMouse(true)} onMouseLeave={() => setMouse(false)}>Detail</div>
                        <ul>
                            {mouse === true && item.productDetail.length > 0 && item.productDetail.map((detail, index) => (
                                <li key={index}>{detail.info}</li>
                            ))}
                        </ul> */}
                    </div>
                ))}
            </div>
        </>
    )
}
export default ListProduct