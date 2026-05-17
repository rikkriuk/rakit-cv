import type { ReactNode } from "react";

type AppButtonProps = {
   type?: "primary" | "secondary" | "reset";
   icon?: ReactNode;
   rightIcon?: ReactNode;
   label: string | ReactNode;
   disabled?: boolean;
   className?: string;
   onClick?: () => void;
}

const AppButton = ({ 
   type = "primary",
   icon,
   rightIcon,
   disabled,
   label,
   className,
   onClick,
}: AppButtonProps) => {
   let defaultClass = `cursor-pointer transition active:scale-95 ${(icon || rightIcon) && "flex items-center justify-center gap-2"}`;
   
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
         disabled={disabled ?? false}
         className={`${defaultClass} ${className} `}
         onClick={onClick ?? onClick}
      >
         {icon}
         {label}
         {rightIcon}
      </button>
   )
}

export default AppButton;