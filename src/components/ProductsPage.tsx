import axios from "axios";
import { useState, useEffect } from "react";

interface Product {
    name: string;
    price: number;
    image: string;
    quantity?: number;
}

import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp, FaSearch } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";

export default function ProductPage() {
    const images = ["/agr.webp", "/market.webp", "/uganda.jpg"];
    const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
    const [cart, setCart] = useState<Product[]>([]);
    const [product, setProducts] = useState<any[]>([]);

    // Fetch displayed products from the backend 
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get("http://localhost:3000/products/product");
                setProducts(response.data);
                console.log(response.data);
            } catch (err) {
                console.error('Failed to fetch products', err);
            }
        };
        fetchProducts();
    }, []);

    // Fetch cart from localStorage on mount
    useEffect(() => {
        const storedCart = localStorage.getItem("cart");
        if (storedCart) {
            const parsedCart = JSON.parse(storedCart);
            // Ensure price remains a number for each product
            const validatedCart = parsedCart.map((item: Product) => ({
                ...item,
                price: Number(item.price), // Explicitly convert price to a number
            }));
            setCart(validatedCart);
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    // Automatically change images every 10 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 10000); // Change image every 10 seconds
        return () => clearInterval(interval); // Cleanup interval on component unmount
    }, [images.length]);

    // Active product type state
    const [activeProductType, setActiveProductType] = useState<string>("Fresh Products");
    const [activeLink, setActiveLink] = useState("/"); // Default active link

    const icons = [
        { link: "#", icon: <FaFacebook /> },
        { link: "#", icon: <FaInstagram /> },
        { link: "#", icon: <FaWhatsapp /> },
        { link: "#", icon: <FaTwitter /> },
    ];

    const navbar = [
        { link: "/", name: "Home" },
        { link: "/about", name: "About" },
        { link: "/service", name: "Services" },
        { link: "/products", name: "Products" },
        { link: "/contact", name: "Contact" },
    ];

    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Add search functionality here
    };

    const productTypes = [
        "Fresh Products",
        "Non-Fresh Products",
        "HandCrafted Products",
        "Exports Products",
    ];

    const button = [
        {
            name: "Login",
            className: "bg-primary-color px-6 flex items-center justify-center py-2 rounded-md text-white",
            link: "/login",
        },
        {
            name: "Register",
            className: "border-[1.5px] border-primary-color px-6 flex items-center justify-center py-2 rounded-md text-primary-color",
            link: "/register",
        },
    ];

    // Synchronize active link with the current URL
    useEffect(() => {
        setActiveLink(window.location.pathname);
    }, []);

    const addToCart = (product: any) => {
        setCart((prevCart) => {
            const existingProduct = prevCart.find((item) => item.name === product.name);
            if (existingProduct) {
                return prevCart.map((item) =>
                    item.name === product.name ? { ...item, quantity: (item.quantity || 1) + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const baseURL = 'http://localhost:3000/uploads/';

    return (
        <div className="flex flex-col min-h-screen">
            {/* Navigation Header - Fixed */}
            <div className="fixed top-0 left-0 right-0 z-50">
                {/* Top bar */}
                <div className="bg-primary-color px-4 md:px-10 py-2 md:flex justify-between items-center text-white font-medium hidden">
                    <p className="text-xs md:text-sm">Call us for any help : +250 000 000 000</p>
                    <p className="text-xs md:text-sm">Made in Uganda Ltd</p>
                    <div className="flex justify-center items-center gap-3 md:gap-5">
                        {icons.map((item, index) => (
                            <div key={index} className="flex items-center justify-center">
                                <a href={item.link} className="text-sm md:text-base">{item.icon}</a>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Navbar */}
                <div className="bg-white shadow-sm h-16 flex justify-between items-center px-4 md:px-10">
                    {/* Logo */}
                    <div className="flex gap-2 md:gap-4 items-center">
                        <img
                            src="/madeinug.jpg"
                            alt="Logo"
                            className="h-12 w-16 md:h-16 md:w-20 rounded-md"
                        />
                        <h1 className="font-bold text-gray-700 text-xs sm:text-sm md:text-base lg:text-lg">
                            Made In Uganda Online Ltd
                        </h1>
                    </div>

                    {/* Navbar Links - Hidden on mobile */}
                    <div className="hidden lg:flex gap-5 items-center">
                        {navbar.map((item, index) => (
                            <a
                                key={index}
                                href={item.link}
                                onClick={() => setActiveLink(item.link)}
                                className={`${
                                    activeLink === item.link
                                        ? "text-green-600 font-bold"
                                        : "text-gray-700"
                                } hover:text-green-600 text-sm md:text-base`}
                            >
                                {item.name}
                            </a>
                        ))}

                        {/* Buttons */}
                        {button.map((item, index) => (
                            <a key={index} href={item.link} className={`${item.className} text-sm md:text-base`}>
                                {item.name}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Product Categories & Search Bar */}
                <div className="bg-primary-color px-4 md:px-10 py-3 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-3 md:gap-5 text-white">
                        {productTypes.map((item, index) => (
                            <a
                                key={index}
                                href="#"
                                className="text-xs md:text-sm text-white hover:text-yellow-200 whitespace-nowrap"
                            >
                                {item}
                            </a>
                        ))}
                    </div>

                    {/* Search Form */}
                    <form onSubmit={handleSearch} className="flex items-center flex-1 max-w-xs md:max-w-sm lg:max-w-md">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search products..."
                            className="px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:border-primary-color w-full text-sm"
                        />
                        <button
                            type="submit"
                            className="bg-white px-3 py-2 text-primary-color rounded-r-md hover:bg-primary-color hover:text-white transition-all"
                        >
                            <FaSearch />
                        </button>
                    </form>

                    <div className="flex items-center">
                        <a href="/cart" className="text-white text-xl md:text-2xl relative">
                            <FaCartShopping />
                            {cart.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-white text-primary-color text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                    {cart.reduce((total, item) => total + (item.quantity || 1), 0)}
                                </span>
                            )}
                        </a>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <div
                className="h-[400px] md:h-[500px] lg:h-[600px] w-full bg-cover bg-center text-white flex items-center justify-center"
                style={{
                    backgroundImage: `url(${images[currentImageIndex]})`,
                    marginTop: '163px' // Account for fixed header height
                }}
            >
                <div className="flex items-center justify-center flex-col gap-3 md:gap-5 text-center px-4 md:px-10 bg-black bg-opacity-40 rounded-lg p-6 md:p-8">
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">Explore Our Exclusive Products</h1>
                    <p className="text-sm md:text-base lg:text-lg max-w-2xl">
                        Discover the best quality fresh, handcrafted, and export products for your needs.
                    </p>
                    <button className="bg-primary-color hover:bg-white w-full max-w-[200px] hover:text-primary-color text-white font-semibold py-3 px-6 rounded-lg transition-all">
                        Shop Now
                    </button>
                </div>
            </div>

            {/* Products Section */}
            <div className="container mx-auto px-4 md:px-6 lg:px-10 py-8 md:py-12">
                <h1 className="text-xl md:text-2xl font-bold text-gray-600 mb-6 md:mb-8">Our Products</h1>

                {/* Product Type Selection */}
                <div className="flex flex-wrap gap-3 md:gap-5 mb-8">
                    {productTypes.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveProductType(item)}
                            className={`${
                                activeProductType === item
                                    ? "text-primary-color font-semibold border-b-2 border-primary-color"
                                    : "text-gray-600"
                            } hover:text-primary-color text-sm md:text-base whitespace-nowrap pb-2 transition-colors duration-200`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {product.length === 0 ? (
                        <div className="col-span-full text-center text-gray-600 py-16">
                            <p className="text-lg">No products available.</p>
                        </div>
                    ) : (
                        product.map((productItem: any, index) => (
                            <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
                                <img
                                    src={`${baseURL}${productItem.image}`}
                                    alt={productItem.name}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-4">
                                    <h2 className="text-base md:text-lg font-semibold mb-2 line-clamp-2">{productItem.name}</h2>
                                    <p className="text-lg font-bold text-primary-color mb-3"><span className="font-medium text-sm">Price:</span>${productItem.price}</p>
                                    <p className="text-lg font-bold text-gray-500 mb-3"><span className="font-medium text-sm">Quantity:</span>{productItem.quantity}</p>

                                    <button
                                        onClick={() => addToCart(productItem)}
                                        className="w-full bg-primary-color text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors duration-300 text-sm md:text-base font-medium"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}