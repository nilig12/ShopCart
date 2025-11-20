// import React, { FC } from "react";
// import Logo from "./Logo";
// import { X } from "lucide-react";
// import Link from "next/link";
// import { headerData } from "@/constants/data";
// import { usePathname } from "next/navigation";
// import SocialMedia from "./SocialMedia";
// import { useOutsideClick } from "@/hooks";
// interface SidebarProps {
//   isOpen: boolean;
//   onClose: () => void; // call signature
// }

// const SideMenu: FC<SidebarProps> = ({ isOpen, onClose }) => {
//   const pathname = usePathname();
//   const sidebarRef = useOutsideClick<HTMLDivElement>(onClose);

//   return (
//     <div
//       className={`fixed inset-y-0 h-screen left-0 w-full z-50 bg-black/50 text-white/70 shadow-xl
//         ${isOpen ? "translate-x-0" : "-translate-x-full"} hoverEffect`}
//     >
//       <div
//         ref={sidebarRef}
//         className="min-w-72 max-w-96 bg-black h-screen p-10 border-r border-r-shop_light_green flex flex-col gap-6
//       "
//       >
//         <div className="flex item-center justify-between gap-5 ">
//           <Logo className="text-white " spanDesign="group-hover:text-white" />
//           <button
//             onClick={onClose}
//             className="hover:text-shop_light_green hoverEffect"
//           >
//             <X />
//           </button>
//         </div>

//         <div className="flex flex-col space-y-3.5 font-semibold tracking-wide">
//           {headerData?.map((item) => (
//             <Link
//               href={item?.href}
//               key={item?.title}
//               className={`hover:text-shop_light_green hoverEffect ${
//                 pathname === item?.href && "text-white"
//               }`}
//             >
//               {item?.title}
//             </Link>
//           ))}
//         </div>
//         <SocialMedia />
//       </div>
//     </div>
//   );
// };

// export default SideMenu;


import React, { FC, useEffect, useState } from "react";
import Logo from "./Logo";
import { X } from "lucide-react";
import Link from "next/link";
import { headerData } from "@/constants/data";
import { usePathname } from "next/navigation";
import SocialMedia from "./SocialMedia";
import { useOutsideClick } from "@/hooks";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const SideMenu: FC<SidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();
  const sidebarRef = useOutsideClick<HTMLDivElement>(onClose);
  const [mounted, setMounted] = useState(false);

  // Ensure component is mounted before applying dynamic classes
  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render anything on server to avoid mismatch
  if (!mounted) {
    return null;
  }

  return (
    <div
      className={`fixed inset-y-0 h-screen left-0 w-full z-50 bg-black/50 text-white/70 shadow-xl transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div
        ref={sidebarRef}
        className="min-w-72 max-w-96 bg-black h-screen p-10 border-r border-r-shop_light_green flex flex-col gap-6"
      >
        <div className="flex item-center justify-between gap-5">
          <Logo className="text-white" spanDesign="group-hover:text-white" />
          <button
            onClick={onClose}
            className="hover:text-shop_light_green hoverEffect"
            aria-label="Close menu"
          >
            <X />
          </button>
        </div>

        <nav className="flex flex-col space-y-3.5 font-semibold tracking-wide">
          {headerData?.map((item) => (
            <Link
              href={item?.href}
              key={item?.title}
              className={`hover:text-shop_light_green hoverEffect ${
                pathname === item?.href && "text-white"
              }`}
              onClick={onClose}
            >
              {item?.title}
            </Link>
          ))}
        </nav>
        <SocialMedia />
      </div>
    </div>
  );
};

export default SideMenu;