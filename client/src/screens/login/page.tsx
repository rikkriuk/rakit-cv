import { FileText } from "lucide-react";
import AppInput from "../../components/AppInput";
import AppButton from "../../components/AppButton";
import { Globe } from "lucide-react";
import { Link } from "react-router-dom";

const LoginPage = () => {
   return (
      <section className="flex bg-white flex-col justify-center items-center min-h-dvh gap-6 p-4">
         <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-primary-dark text-32 font-bold">
               <FileText className="w-8 h-8" />
               <h1>
                  Racik CV
               </h1>
            </div>

            <div className="space-y-1">
               <h2 className="text-dark text-lg font-semibold">Welcome Back!</h2>
               <p className="text-dark-soft text-sm">Sign in to continue building your CV</p>
            </div>
         </div>

         <div 
            className="border bg-white border-[#BCCBB9] rounded-2xl p-8 w-full md:w-105 space-y-6"
         >
            <AppInput 
               label="Email Address"
               placeholder="name@example.com"
            />

            <AppInput 
               label="Password"
               placeholder="•••••••" 
               type="password"
               sideLabel="Forgot password?"
               onSideLabelClick={() => {}}
            />
            
            <AppButton 
               label="Sign In"
            />

            <div className="flex items-center gap-3">
               <div className="flex-1 h-px bg-border bg-[#BCCBB9]" />
               <span className="text-dark-soft text-sm">or continue with</span>
               <div className="flex-1 h-px bg-border bg-[#BCCBB9]" />
            </div>

            <AppButton 
               type="secondary"
               icon={<Globe />}
               label="Continue with Google"
            />
         </div>

         <div>
            <p className="text-sm text-dark-soft space-y-2">
               Don'n have an account?{" "}
               <Link 
                  to={"/register"}
                  className="text-primary-dark font-bold"
               >
                  Sign up
               </Link>
            </p>
         </div>
      </section>
   )
}

export default LoginPage;