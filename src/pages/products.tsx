import Header from "../components/seller/header";
import ProductList from "../components/seller/productlist";
import Sidebar from "../components/seller/sidebar";

export default function ProductsPage(){

    return(
        <div className="flex z-50 min-h-screen">
            <Sidebar onTabChange={() => {}}/>
            <div className="flex-1 min-w-0">
                <Header/>
                <div className="px-4 md:px-6 lg:px-10 py-5 gap-5 flex flex-col">
                    <h2 className="text-lg md:text-xl font-semibold text-primary-color">Your Products</h2>
                    <ProductList/>
                </div>
            </div>
        </div>
    )
}