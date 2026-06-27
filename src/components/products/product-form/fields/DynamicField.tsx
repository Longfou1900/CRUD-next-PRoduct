// // components/product-form/fields/DynamicField.tsx
// import { Controller, Control } from "react-hook-form";
// // import { Field, FieldError, FieldLabel } from "@/components/ui/form";
// import { Field, FieldError, FieldLabel } from "@/components/ui/field";
// import { Input } from "@/components/ui/input";
// import {
//   InputGroup,
//   InputGroupAddon,
//   InputGroupText,
//   InputGroupTextarea,
// } from "@/components/ui/input-group";
// import { FieldConfig } from "../form-fields-config";
// import { ProductForm } from "../product-form-schema";
// // import { InputTextarea } from "@/components/ui/input-textarea";
// // import { FieldConfig } from "@/product-form-fields";
// // import { ProductForm } from "@/product-form-schema";

// type Props = {
//   fieldConfig: FieldConfig;
//   control: Control<ProductForm>;
// };

// export function DynamicField({ fieldConfig, control }: Props) {
//   const { name, type = "text", placeholder, rows } = fieldConfig;

//   return (
//     <Controller
//       name={name}
//       control={control}
//       render={({ field, fieldState }) => (
//         <>
//           <Field>
//             <FieldLabel name={name}>{fieldConfig.label}</FieldLabel>
//             {type === "textarea" ? (
//               <InputGroupTextarea
//                 {...field}
//                 placeholder={placeholder}
//                 rows={rows}
//                 className="min-h-28 resize-none"
//                 value={typeof field.value === "boolean" ? (field.value ? "true" : "false") : field.value}
//                 onChange={(e) => field.onChange(e.target.value)}
//                 name={field.name}
//                 ref={field.ref}
//               />
//             ) : (
//               <InputGroup align="black-end">
//                 <InputGroupAddon>
//                   <InputGroupText className="tabular-nums">
//                     {(String(field.value ?? "").length > 8) && "..." }
//                   </InputGroupText>
//                 </InputGroupAddon>
//                 <Input
//                   type={type}
//                   id={name}
//                   name={name}
//                   placeholder={placeholder}
//                   value={typeof field.value === "boolean" ? (field.value ? "true" : "false") : field.value ?? ""}
//                   onChange={(e) =>
//                     type === "number"
//                       ? field.onChange(e.target.value === "" ? undefined : Number(e.target.value))
//                       : field.onChange(e.target.value)
//                   }
//                   name={field.name}
//                   ref={field.ref}
//                   aria-invalid={fieldState.invalid}
//                 />
//               </InputGroup>
//             )}
//             {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
//           </Field>
//         </>
//       )}
//     />
//   );
// }