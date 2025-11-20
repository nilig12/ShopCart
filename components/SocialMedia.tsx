// import { cn } from "@/lib/utils";
// import {
//   Tooltip,
//   TooltipProvider,
//   TooltipTrigger,
//   TooltipContent,
// } from "@radix-ui/react-tooltip";
// import { Facebook, Github, Linkedin, Slack, Youtube } from "lucide-react";
// import Link from "next/link";
// import React from "react";

// interface Props {
//   className?: string;
//   iconClassName?: string;
//   tooltipClassName?: string;
// }

// const socialLinks = [
//   {
//     title: "YouTube",
//     href: "https://www.youtube.com/@reactjsBD",
//     icon: <Youtube className="w-5 h-5" />,
//   },
//   {
//     title: "GitHub",
//     href: "https://github.com/",
//     icon: <Github className="w-5 h-5" />,
//   },
//   {
//     title: "LinkedIn",
//     href: "https://linkedin.com/",
//     icon: <Linkedin className="w-5 h-5" />,
//   },
//   {
//     title: "Facebook",
//     href: "https://facebook.com/",
//     icon: <Facebook className="w-5 h-5" />,
//   },
//   {
//     title: "Slack",
//     href: "https://slack.com/",
//     icon: <Slack className="w-5 h-5" />,
//   },
// ];

// const SocialMedia = ({ className, iconClassName, tooltipClassName }: Props) => {
//   return (
//     <TooltipProvider>
//       <div className={cn("flex items-center gap-3.5", className)}>
//         {socialLinks?.map((item) => (
//           <Tooltip key={item?.title}>
//             <TooltipTrigger asChild>
//               <Link
//                 href={item?.href}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className={cn(
//                   "p-2 border rounded-full hover:text-white hover:border-green-400 transition-colors duration-200",
//                   iconClassName
//                 )}
//               >
//                 {item?.icon}
//               </Link>
//             </TooltipTrigger>
//             <TooltipContent
//               side="top"
//               className={cn(
//                 "bg-white text-darkColor font-semibold",
//                 tooltipClassName
//               )}
//             >
//               {item?.title}
//             </TooltipContent>
//           </Tooltip>
//         ))}
//       </div>
//     </TooltipProvider>
//   );
// };

// export default SocialMedia;

"use client";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@radix-ui/react-tooltip";
import { Facebook, Github, Linkedin, Slack, Youtube } from "lucide-react";
import Link from "next/link";
import React from "react";

interface Props {
  className?: string;
  iconClassName?: string;
  tooltipClassName?: string;
}

const socialLinks = [
  {
    title: "YouTube",
    href: "https://www.youtube.com/@reactjsBD",
    icon: <Youtube className="w-5 h-5" />,
  },
  {
    title: "GitHub",
    href: "https://github.com/",
    icon: <Github className="w-5 h-5" />,
  },
  {
    title: "LinkedIn",
    href: "https://linkedin.com/",
    icon: <Linkedin className="w-5 h-5" />,
  },
  {
    title: "Facebook",
    href: "https://facebook.com/",
    icon: <Facebook className="w-5 h-5" />,
  },
  {
    title: "Slack",
    href: "https://slack.com/",
    icon: <Slack className="w-5 h-5" />,
  },
];

const SocialMedia = ({ className, iconClassName, tooltipClassName }: Props) => {
  return (
    <TooltipProvider delayDuration={300}>
      <div className={cn("flex items-center gap-3.5", className)}>
        {socialLinks?.map((item) => (
          <Tooltip key={item?.title}>
            <TooltipTrigger asChild>
              <Link
                href={item?.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "p-2 border rounded-full hover:text-white hover:border-green-400 transition-colors duration-200",
                  iconClassName
                )}
              >
                {item?.icon}
              </Link>
            </TooltipTrigger>
            <TooltipContent
              side="top"
              sideOffset={5}
              className={cn(
                "z-50 overflow-hidden rounded-md bg-gray-900 px-3 py-1.5 text-xs text-white shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
                tooltipClassName
              )}
            >
              {item?.title}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
};

export default SocialMedia;