import AppInput from "../../../components/AppInput";

export type FieldStepFormConfig = {
   key: string
   label: string
   placeholder?: string
   type?: "text" | "password" | "textarea"
   sideLabel?: string
   onSideLabelClick?: () => void
}

type StepFormProps = {
   fields: FieldStepFormConfig[]
   data: Record<string, string>
   onChange: (key: string, value: string) => void
}

const StepForm = ({ fields, data, onChange }: StepFormProps) => {
   const renderFields = (fields: FieldStepFormConfig[]) => {
      return fields.map(
         ({ key, label, placeholder, type, sideLabel, onSideLabelClick }) => (
         <AppInput
            key={key}
            label={label}
            placeholder={placeholder}
            type={type ?? "text"}
            sideLabel={sideLabel}
            onSideLabelClick={onSideLabelClick}
            value={data[key] ?? ""}
            onChange={(e) => onChange(key, e.target.value)}
         />
         )
      );
   };

   return <div className="space-y-3">{renderFields(fields)}</div>;
};

export default StepForm;