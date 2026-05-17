import type React from "react";
import { generateFormName } from "../helpers/text";
import { EyeClosed, EyeIcon } from "lucide-react";
import AppButton from "./AppButton";
import { useState } from "react";

type AppInputProps = {
   label: string
   type?: "text" | "password" | "textarea"
   sideLabel?: string
   onSideLabelClick?: () => void
} & React.InputHTMLAttributes<HTMLInputElement>

const AppInput = ({
   label,
   type = "text",
   sideLabel,
   onSideLabelClick,
   ...props
}: AppInputProps ) => {
   const formName = generateFormName(label);
   const [eyeOpen, setEyeOpen] = useState(false);
   
   const inputType = type === "password"
      ? eyeOpen ? "text" : "password"
      : type

   return (
      <div className="flex flex-col gap-1">
         <div className="flex items-center justify-between">
         <label
            htmlFor={formName}
            className="text-dark-soft text-xs"
         >
            {label}
         </label>

         {sideLabel && (
            onSideLabelClick
               ? <button
                  type="button"
                  onClick={onSideLabelClick}
                  className="text-xs text-primary-dark hover:underline cursor-pointer"
               >
                  {sideLabel}
               </button>
               : <span className="text-xs text-dark-soft opacity-50">
                  {sideLabel}
               </span>
         )}
         </div>
         
         <div className="relative">
         {type === "textarea" ? (
            <textarea
               id={formName}
               className="app-input w-full"
               rows={4}
               {...(props as any)}
            />
         ) : (
            <>
               <input
                  id={formName}
                  type={inputType}
                  className={`app-input w-full ${type === "password" ? "pr-10!" : ""}`}
                  {...props}
               />

               {type === "password" && (
                  <AppButton 
                     type="reset" 
                     label={eyeOpen ? <EyeIcon /> :<EyeClosed />} 
                     className="absolute right-6 translate-1/2" 
                     onClick={() => setEyeOpen(!eyeOpen)} 
                  />
               )}
            </>
         )}
         </div>
      </div>
   )
}

export default AppInput;