"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl } from "@/components/ui/form";
import CustomFormField from "../CustomFormField";
import { FaAllergies, FaRegUser } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { MdEmail, MdOutlineLocationCity, MdWork } from "react-icons/md";
import { GiMedicines } from "react-icons/gi";
import SubmitButton from "../SubmitButton";
import { useState } from "react";
import { RegisterFormValidation } from "@/lib/validation";
import { useRouter } from "next/navigation";
import { createUser } from "@/lib/actions/patient.action";
import { FormFieldType } from "./RegisterForm";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Doctors, GenderOptions } from "@/constants";
import { Label } from "../ui/label";
import { SelectItem } from "@radix-ui/react-select";
import Image from "next/image";

const PatientForm = () => {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof RegisterFormValidation>>({
    resolver: zodResolver(RegisterFormValidation),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  // 2. Define a submit handler.
  async function onSubmit({
    name,
    email,
    phone,
  }: z.infer<typeof RegisterFormValidation>) {
    setIsLoading(true);

    try {
      const userData = { name, email, phone };

      const user = await createUser(userData);

      if (user) router.push(`/patient/${user.$id}/register`);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <section className="space-y-4 mb-12">
          <h1 className="header text-2xl">Welcome</h1>
          <p className="text-dark-700">Let us know more about you.</p>
        </section>
        <section className="space-y-4 mb-8">
          <h4 className="header text-2xl">Personal Information</h4>
        </section>

        {/* using custom field components for all the form fields of this page */}
        <CustomFormField
          control={form.control}
          fieldType={FormFieldType.INPUT}
          name="name"
          label="Full Name"
          placeholder="Enter your full name"
          icon={FaRegUser}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.INPUT}
            name="email"
            label="Email"
            placeholder="Eg. jondoe@xyz.com"
            icon={MdEmail}
          />
          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.PHONE_INPUT}
            name="phone"
            label="Phone Number"
            placeholder="Eg. +91 1234567890"
          />
          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.DATE_PICKER}
            name="birthDate"
            label="Date of Birth"
            icon={SlCalender}
          />
          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.SKELETON}
            name="gender"
            label="Gender"
            renderSkeleton={(field) => {
              return (
                <FormControl>
                  <RadioGroup
                    className="flex h-11"
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    {GenderOptions.map((option) => {
                      return (
                        <div key={option} className="radio-group">
                          <RadioGroupItem value={option} id={option} />
                          <Label htmlFor={option} className="cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      );
                    })}
                  </RadioGroup>
                </FormControl>
              );
            }}
          />
          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.INPUT}
            name="emergencyContactName"
            label="Emergency contact name"
            placeholder="Enter your emergency contact name"
            icon={FaRegUser}
          />
          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.PHONE_INPUT}
            name="emergencyContactNumber"
            label="Emergency contact number"
            placeholder="Eg. +91 1234567890"
          />
          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.INPUT}
            name="allergies"
            label="Allergies"
            placeholder="Any allergies"
            icon={FaAllergies}
          />
          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.INPUT}
            name="currentMedication"
            label="Current medication"
            placeholder="Any current medication"
            icon={GiMedicines}
          />
        </div>
        <CustomFormField
          control={form.control}
          fieldType={FormFieldType.INPUT}
          name="address"
          label="Address"
          placeholder="House No, Street, City, State, Zip Code"
          icon={MdOutlineLocationCity}
        />
        <CustomFormField
          control={form.control}
          fieldType={FormFieldType.INPUT}
          name="occupation"
          label="Occupation"
          placeholder="Enter your occupation"
          icon={MdWork}
        />

        <section className="space-y-4 mb-8">
          <h4 className="header text-2xl">Medical Information</h4>
        </section>

        <CustomFormField
          control={form.control}
          fieldType={FormFieldType.SELECT}
          name="primaryPhysician"
          label="Primary Physician"
          placeholder="Select a physician"
          
        >
            {Doctors.map((doctor)=>{
                return (
                <SelectItem key={doctor.name} value={doctor.name}>
                    <div className="flex cursor-pointer items-center gap-2">
                        <Image
                            src={doctor.image}
                            alt="doctor"
                            height={50}
                            width={50}
                            className="rounded-full"
                        />
                        <p>{doctor.name}</p>
                    </div>
                </SelectItem>)
            })}
        </CustomFormField>
        <SubmitButton isLoading={isLoading}>Get Started</SubmitButton>
      </form>
    </Form>
  );
};

export default PatientForm;
