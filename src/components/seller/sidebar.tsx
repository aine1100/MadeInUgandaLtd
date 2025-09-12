import { FC } from 'react';
import { FaChartSimple } from 'react-icons/fa6';
import {
  FiLogOut,
  FiList,
  FiGrid,
} from 'react-icons/fi';

const TABS = [
  { label: 'Dashboard', icon: FiGrid, href: '/Dashboard' },
  { label: 'Products', icon: FiList, href: '/sellerProducts' },
  { label: 'Analytics', icon: FaChartSimple, href: '/analytics' },
];

interface SidebarProps {
  onTabChange: (tab: string) => void;
}

const Sidebar: FC<SidebarProps> = ({ onTabChange }) => {
  const currentPath = window.location.pathname;

  return (
    <div className="w-64 lg:w-72 flex flex-col bg-white h-screen p-4 md:p-6 shadow-md justify-between sticky top-0">
      <div className='flex flex-col gap-6 md:gap-10 items-start justify-start'>
        <h2 className="text-xs md:text-sm font-semibold text-primary-color mb-4 md:mb-8">Made In Uganda Online Ltd</h2>
        <nav className="space-y-3 md:space-y-4 w-full">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentPath === tab.href;

            return (
              <a
                key={tab.label}
                href={tab.href}
                onClick={() => onTabChange(tab.label)}
                className={`flex items-center rounded-md px-4 md:px-6 lg:px-10 py-2 text-sm md:text-base transition-colors duration-200 ${
                  isActive
                    ? 'bg-primary-color text-white'
                    : 'text-gray-700 hover:bg-primary-color hover:text-white'
                }`}
              >
                <Icon className="mr-2 md:mr-3 text-sm md:text-base" />
                <span className="hidden sm:block">{tab.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
      <button className="flex items-center bg-red-600 text-white mt-8 w-full px-4 md:px-6 lg:pl-[2rem] py-2 rounded-md hover:bg-red-700 transition-colors duration-200 text-sm md:text-base">
        <FiLogOut className="mr-2 md:mr-3" />
        <span className="hidden sm:block">Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;