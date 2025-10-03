import AddDetail from "../components/Admin/AddDetail"
import Private from "../components/Allroutes/Private"
import ProductDetail from "../components/User/ProductDetail"
import ViewCategory from "../components/Admin/ViewCategory"
import LayoutDefault from "../layouts/LayoutDefault"
import Admin from "../pages/Admin"
import Cart from "../pages/Cart"
import Home from "../pages/Home"
import Login from "../pages/Login"
import Login4Admin from "../pages/Login4Admin"
import Signin from "../pages/Signin"
import User from "../pages/User"
import Information from "../pages/User/Infomation"
import AddressUser from "../pages/User/Address-User"
import PageOrderReview from "../pages/PageOrderReivew"
import MyOrders from "../pages/User/MyOrders"
import ListProduct from "../components/Admin/ListProduct"
import OrderAdmin from "../pages/OrderAdmin"

export const routes = [
    {
        path: '/',
        element: <LayoutDefault />,
        children: [
            {
                path: '/',
                element: <Login />
            },
            {
                path: 'signin',
                element: <Signin />
            },
            {
                path: 'admin',
                element: <Login4Admin />
            },
            {
                element: <Private />,
                children: [
                    {
                        path: 'home',
                        element: <Home />
                    },
                    {
                        path: 'cart',
                        element: <Cart />
                    },
                    {
                        path: 'detail',
                        element: <ProductDetail />
                    },
                    {
                        path: 'admin-home',
                        element: <Admin />
                    },
                    {
                        path: '/list-product',
                        element: <ListProduct />
                    },
                    {
                        path: 'admin-home/:name',
                        element: <ViewCategory />
                    },
                    {
                        path: 'admin-home/:name/:id',
                        element: <AddDetail />
                    },
                    {
                        path: '/user',
                        element: <User />
                    },
                    {
                        path: '/order-review',
                        element: <PageOrderReview />
                    },
                    {
                        path: 'order',
                        element: <MyOrders />
                    },
                    {
                        path: 'order-admin',
                        element: <OrderAdmin />
                    }
                ]
            }
        ]
    }
]