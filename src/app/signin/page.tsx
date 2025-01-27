// "use client";

// import Link from "next/link";
// import { useActionState, useState } from "react";
// import { authenticate } from "../actions/auth";


// export default function page() {
//   const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);
  
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isFormValid, setIsFormValid] = useState(true);
  
//   // Basic form validation to ensure email and password are not empty
//   const validateForm = () => {
//     if (!email || !password) {
//       setIsFormValid(false);
//       return false;
//     }
//     setIsFormValid(true);
//     return true;
//   };

//   const handleSubmit = async (event: React.FormEvent) => {
//     event.preventDefault();

//     // Ensure the form is valid before proceeding
//     if (!validateForm()) return;

//     // Create the FormData object
//     const formData = new FormData();
//     formData.append("email", email);
//     formData.append("password", password);

//     // Execute the form action (authentication)
//     formAction(formData);
//   };

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
//       <div className="w-full max-w-sm space-y-6 rounded-lg shadow-lg bg-white p-8">
//         <h1 className="text-center text-3xl font-semibold text-gray-900 mb-6">Sign In</h1>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input type="hidden" name="redirectTo" value="/dashboard" />

//           <div className="relative">
//             <input
//               type="email"
//               name="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full rounded-md border border-gray-300 px-3 py-5 text-sm focus:border-black focus:outline-none"
//             />
//             <label className="absolute left-3 top-2 text-xs text-gray-600">EMAIL</label>
//           </div>

//           <div className="relative">
//             <input
//               type="password"
//               name="password"
//               required
//               minLength={8}
//               maxLength={25}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full rounded-md border border-gray-300 px-3 py-5 text-sm focus:border-black focus:outline-none"
//             />
//             <label className="absolute left-3 top-2 text-xs text-gray-600">PASSWORD</label>
//           </div>

//           {!isFormValid && (
//             <p className="text-center text-sm text-red-500">Please fill in all fields.</p>
//           )}

//           <button
//             type="submit"
//             disabled={isPending}
//             className="w-full rounded-md bg-black py-2 text-sm font-medium text-white hover:bg-gray-900 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-300"
//           >
//             {isPending ? "Logging In..." : "Login"}
//           </button>

//           <p className="text-center text-xs text-gray-600">
//             No Account?{" "}
//             <Link className="text-blue-400 hover:text-blue-600" href="/signup">
//               Create One
//             </Link>
//           </p>

//           {errorMessage && (
//             <p className="text-center text-sm text-red-500">{errorMessage}</p>
//           )}
//         </form>

        
//          {/* <div className="text-center space-y-2 mt-6">
//           <p className="text-xs text-gray-600">Or sign in with</p>
//           <button className="w-full py-2 px-4 rounded-md bg-blue-500 text-white hover:bg-blue-600 focus:outline-none">
//             Google
//           </button>
//           <button className="w-full py-2 px-4 rounded-md bg-gray-800 text-white hover:bg-gray-900 focus:outline-none">
//             GitHub
//           </button>
//         </div>  */}


//       </div>
//     </div>
//   );
// }

// ------------------------------------------------------------------------------------------------------new code 2


"use client";

import Link from "next/link";
import { useActionState } from "react";
import { authenticate } from "../actions/auth";

export default function Page() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="w-full max-w-sm space-y-6">
        <h1 className="text-center text-2xl font-semibold text-gray-900">
          Sign in
        </h1>
        <form action={formAction} className="space-y-4">
          <input type="hidden" name="redirectTo" value="/dashboard" />

          <div className="relative h-fit">
            <input
              className="w-full rounded-md border border-gray-300 px-3 pb-1 pt-7 text-sm focus:border-black focus:outline-none"
              type="email"
              name="email"
              required
            />
            <label className="absolute left-3 top-2 text-[12px]">EMAIL</label>
          </div>

          <div className="relative h-fit">
            <input
              className="w-full rounded-md border border-gray-300 px-3 pb-1 pt-7 text-sm focus:border-black focus:outline-none"
              type="password"
              name="password"
              required
              minLength={8}
            />
            <label className="absolute left-3 top-2 text-[12px]">
              PASSWORD
            </label>
          </div>

          <button
            disabled={isPending}
            className="w-full rounded-md bg-black py-2 text-sm font-medium text-white hover:bg-gray-900 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            {isPending ? "Logging in..." : "Log in"}
          </button>

          <p className="text-center text-xs text-gray-600">
            No account?{" "}
            <Link className="text-blue-400 hover:text-blue-600" href="/signup">
              Create one
            </Link>
          </p>

          {errorMessage && (
            <p className="text-center text-sm text-red-500">{errorMessage}</p>
          )}
        </form>
      </div>
    </div>
  );
}
