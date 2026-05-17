type StepIndicatorProps = {
   total: number
   current: number
}

const StepIndicator = ({ total, current }: StepIndicatorProps) => {
   return (
      <div className="flex items-center gap-2">
         {Array.from({ length: total }).map((_, i) => (
         <div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
               i + 1 === current
               ? "w-6 bg-primary"
               : i + 1 < current
               ? "w-2 bg-primary/40"
               : "w-2 bg-gray-200"
            }`}
         />
         ))}
      </div>
   )
}

export default StepIndicator;