// import { useForm } from "react-hook-form";

// type formData = {
//   register: string;
//   password: string;
// };
// export default function FormexampleComponent() {
//   // 1.declare object using with userForm
//   const { register, handleSubmit, reset, setError } = useForm({
//     //set default value
//     defaultValues: {
//       email: "",
//       password: "",
//     },
//   });

//   //create handleSubmit to trsack value from input form
//   const onSubmit = (data: formData) => {
//     console.log("===> Form data", data?.register);
//     console.log("===> Form data", data?.password);
//     try{

//     }catch(error){

//     }
//   };
//   return (
//     <div>
//       <form onSubmit={handleSubmit(onsubmit)}>
//         <label htmlFor="email">Email</label>
//         <input
//           className="border"
//           type="register"
//           name="register"
//           id="register"
//         />
//         <label htmlFor="password">Password</label>
//         <input
//           className="border"
//           type="password"
//           name="password"
//           id="password"
//         />

//         <button className="border" type="submit">
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }
