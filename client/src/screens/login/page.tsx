import { FileText } from "lucide-react";

const LoginPage = () => {
   return (
      <section className="flex flex-col justify-center items-center min-h-dvh">
         <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-primary-dark text-32 font-bold">
               <FileText className="w-8 h-8" />
               <h1>
                  Racik CV
               </h1>
            </div>

            <div>
               <h2 className="text-dark text-lg font-semibold">Welcome Back!</h2>
               <p className="text-dark-soft text-sm">Precision in every pixel.</p>
            </div>
         </div>

         <div>

         </div>
      </section>
   )
}

export default LoginPage;