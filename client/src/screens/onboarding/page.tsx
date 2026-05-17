import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { useState } from "react";
import StepIndicator from "../../components/Step";
import AppButton from "../../components/AppButton";
import StepForm from "./components/StepForm";
import { STEPS, STEP_FIELDS } from "./const";

const OnBoardingPage = () => {
   const [currentStep, setCurrentStep] = useState(1)
   const [formData, setFormData] = useState<Record<string, string>>({})

   const handleChange = (key: string, value: string) => {
      setFormData(prev => ({ ...prev, [key]: value }))
   }

   const step = STEPS[currentStep - 1]

   const handleNext = () => {
      if (currentStep < STEPS.length) setCurrentStep((prev) => prev + 1)
   }

   const handleBack = () => {
      if (currentStep > 1) setCurrentStep((prev) => prev - 1)
   }

   const handleFinish = () => {
      console.log("FORM DATA", formData)
   }

   return (
      <section className="flex flex-col justify-center items-center min-h-dvh gap-6 p-4">
         <div className="flex items-center justify-center gap-2 text-primary-dark text-32 font-bold">
            <FileText className="w-8 h-8" />
            <h1>
               Racik CV
            </h1>
         </div>

         <div
            className="border border-[#BCCBB9] rounded-2xl p-8 w-full md:w-150 space-y-6 bg-white"
         >
            <div className="flex flex-col items-center gap-2">
               <StepIndicator total={STEPS.length} current={currentStep} />
               <p className="text-xs text-gray-400">
                  Step {currentStep} of {STEPS.length}
               </p>
               <h2 className="text-lg font-semibold text-center">{step.title}</h2>
               <p className="text-base text-dark-soft text-center">{step.subtitle}</p>
            </div> 

            <div>
               <StepForm
                  fields={STEP_FIELDS[currentStep - 1]}
                  data={formData}
                  onChange={handleChange}
               />
            </div>

            <hr className="border-[#BCCBB9] opacity-30" />

            <div className="flex justify-between items-center gap-4">
               <AppButton
                  icon={<ArrowLeft className="w-5 h-5" />}
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  label="Back"
                  type="reset"
                  className="disabled:opacity-0 disabled:pointer-events-none"
               />

               <AppButton
                  rightIcon={currentStep !== STEPS.length && <ArrowRight className="w-5 h-5" />}
                  label={currentStep === STEPS.length ? "Finish" : "Next"}
                  onClick={currentStep === STEPS.length ? handleFinish : handleNext}
                  className="text-base! font-bold! w-auto! py-2.5! px-6!"
               />
            </div>
         </div>
      </section>
   )
}

export default OnBoardingPage;