import { FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navigation = () => {
    const navItems = [
        { label: "TRANG CHỦ", link: "/", active: true },
        { label: "GIỚI THIỆU", link: "/gioi-thieu", hasDropdown: true },
        { label: "KHÓA HỌC TIN HỌC", link: "/khoa-hoc", hasDropdown: true },
        { label: "LỊCH KHAI GIẢNG", link: "/lich-khai-giang" },
        { label: "KIỂM TRA ĐẦU VÀO", link: "/kiem-tra", hasDropdown: true },
        { label: "THƯ VIỆN TIN HỌC", link: "/thu-vien", hasDropdown: true },
        { label: "TIN TỨC", link: "/tin-tuc", hasDropdown: true },
        { label: "LIÊN HỆ", link: "/lien-he" },
    ];

    return (
        <div className="w-full bg-gradient-to-r from-teal-600 to-blue-800 text-white">
            <div className="w-full max-w-[1360px] mx-auto">
                <nav className="flex items-center justify-between">
                    <ul className="flex flex-wrap items-center gap-1 text-white text-sm font-bold uppercase tracking-wide">
                        {navItems.map((item, index) => (
                            <li key={index} className="relative group">
                                <Link
                                    to={item.link}
                                    className={`flex items-center gap-1 px-6 py-4 hover:bg-white/10 transition-colors ${item.active
                                        ? "border-b-4 border-yellow-400"
                                        : "border-b-4 border-transparent"
                                        }`}
                                >
                                    {item.label}
                                    {item.hasDropdown && (
                                        <FaChevronDown size={10} className="mt-0.5" />
                                    )}
                                </Link>

                                {/* Dropdown Placeholder - can be expanded later */}
                                {item.hasDropdown && (
                                    <div className="absolute top-full left-0 w-48 bg-white text-gray-800 shadow-lg rounded-b-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 transform origin-top scale-y-95 group-hover:scale-y-100 duration-200">
                                        <ul className="py-2 text-xs font-semibold">
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                Submenu 1
                                            </li>
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                Submenu 2
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </div>
    );
};

export default Navigation;
