import type { ReactNode } from "react";

type AppButtonProps = {
   type?: "primary" | "secondary" | "reset";
   icon?: ReactNode;
   label: string | ReactNode;
   className?: string;
   onClick?: () => void;
}

const AppButton = ({ 
   type = "primary",
   icon,
   label,
   className,
   onClick,
}: AppButtonProps) => {
   let defaultClass = `cursor-pointer transition active:scale-95 ${icon && "flex items-center justify-center gap-2"}`;
   
   switch (type) {
      case "primary":
         className += " bg-primary w-full p-3.5 rounded-lg text-white md:text-[#004B1E] text-lg md:text-2xl font-semibold"
         break;
      case "secondary":
         className += " border w-full p-3.5 rounded-lg text-[#004B1E] text-lg md:text-2xl font-semibold"
         break;
      case "reset":
         className += " border-none"
         break;
      default:
         console.log("default")
   }

   return (
      <button
         className={`${defaultClass} ${className} `}
         onClick={onClick}
      >
         {icon}
         {label}
      </button>
   )
}

export default AppButton;