"use client";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Control } from "react-hook-form";
import { FormFieldType } from "./forms/RegisterForm";
import { IconType } from "react-icons";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Select } from "./ui/select";
import { SelectContent, SelectTrigger, SelectValue } from "@radix-ui/react-select";

interface CustomProps {
  control: Control<any>;
  fieldType: FormFieldType;
  name: string;
  label?: string;
  placeholder?: string;
  icon?: IconType;
  disabled?: boolean;
  dateFormat?: string;
  showTimeSelect?: boolean;
  children?: React.ReactNode;
  renderSkeleton?: (field: any) => React.ReactNode;
}

// component named render field for different type of input fields.. just a wrapper for the input field
const RenderField = ({ field, props }: { field: any; props: CustomProps }) => {
  const { fieldType, placeholder, icon: Icon, showTimeSelect, dateFormat, renderSkeleton } = props;

  // based on types of input fields we used switch case to handle that and return jsx for that
  switch (fieldType) {
    case FormFieldType.INPUT:
      return (
        <div className="flex rounded-md border border-dark-500 bg-dark-400 items-center">
          {Icon && (
            <span className="ml-2">
              <Icon size={20} />
            </span>
          )}
          <FormControl>
            <Input
              placeholder={placeholder}
              {...field}
              className="shad-input border-0"
            />
          </FormControl>
        </div>
      );

    case FormFieldType.PHONE_INPUT:
      return (
        <FormControl>
          <PhoneInput
            defaultCountry="IN"
            placeholder={placeholder}
            international
            withCountryCallingCode
            value={field.value as E164Number | undefined}
            onChange={field.onChange}
            className="rounded-md border border-dark-500 bg-dark-400 p-2"
          />
        </FormControl>
      );

    case FormFieldType.DATE_PICKER:
      return (
        <div className="flex rounded-md border border-dark-500 bg-dark-400 p-2">
          {Icon && (
            <span className="mr-1">
              <Icon size={20} />
            </span>
          )}
          <FormControl>
            <DatePicker
              selected={field.value}
              onChange={(date) => field.onChange(date)}
              dateFormat={dateFormat ?? "MM/dd/yyyy"}
              showTimeSelect={showTimeSelect ?? false}
              timeInputLabel="Time:"
            />
          </FormControl>
        </div>
      );

      case FormFieldType.SELECT:
        return(
            <FormControl>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl className="shad-select-trigger">
                        <SelectTrigger>
                        <SelectValue placeholder={placeholder} />
                        </SelectTrigger>
                    </FormControl>
                    <SelectContent className="shad-selct-content">{props.children}</SelectContent>
                </Select>
            </FormControl>
        )
      case FormFieldType.SKELETON:
        return renderSkeleton ? renderSkeleton(field): null;
    default:
      break;
  }
};

const CustomFormField = (props: CustomProps) => {
  const { control, fieldType, name, label } = props;
  return (
    <div>
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem>
            {fieldType !== FormFieldType.CHECKBOX && label && (
              <FormLabel>{label}</FormLabel>
            )}

            <RenderField field={field} props={props} />

            <FormMessage className="shad-error" />
          </FormItem>
        )}
      />
    </div>
  );
};

export default CustomFormField;
