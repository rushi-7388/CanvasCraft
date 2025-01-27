// "use client";

// import Link from "next/link";
// import { useActionState } from "react";
// import { register } from "../actions/auth";

// export default function Page() {
//   const [errorMessage, formAction, isPending] = useActionState(
//     register,
//     undefined,
//   );
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-white px-4">
//       <div className="w-full max-w-sm space-y-6">
//         <h1 className="text-center text-2xl font-semibold text-gray-900">
//           Sign Up
//         </h1>
//         <form action={formAction} className="space-y-4">
//           <div className="relative h-fit">
//             <input
//               className="w-full rounded-md border border-gray-300 px-3 pb-1 pt-7 text-sm focus:border-black focus:outline-none"
//               type="email"
//               name="email"
//               required
//             />
//             <label className="absolute left-3 top-2 text-[12px]">EMAIL</label>
//           </div>

//           <div className="relative h-fit">
//             <input
//               className="w-full rounded-md border border-gray-300 px-3 pb-1 pt-7 text-sm focus:border-black focus:outline-none"
//               type="password"
//               name="password"
//               required
//               minLength={8}
//             />
//             <label className="absolute left-3 top-2 text-[12px]">
//               PASSWORD
//             </label>
//           </div>

//           <button
//             disabled={isPending}
//             className="w-full rounded-md bg-black py-2 text-sm font-medium text-white hover:bg-gray-900 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-300"
//           >
//             {isPending ? "Registering..." : "Register"}
//           </button>

//           <p className="text-center text-xs text-gray-600">
//             Have an account?{" "}
//             <Link className="text-blue-400 hover:text-blue-600" href="/signin">
//               Sign in
//             </Link>
//           </p>

//           {errorMessage && (
//             <p className="text-center text-sm text-red-500">{errorMessage}</p>
//           )}
//         </form>
//       </div>
//     </div>
//   );
// }




// "use client";

// import { useState, useTransition } from "react";
// import Link from "next/link";
// import { register } from "../actions/auth"; // Import your server action here

// export default function Page() {
//   const [errorMessage, setErrorMessage] = useState(null);
//   const [isPending, startTransition] = useTransition();

//   const handleSubmit = (event) => {
//     event.preventDefault(); // Prevent page reload on form submit

//     const formData = new FormData(event.target);
//     const email = formData.get("email");
//     const password = formData.get("password");

//     startTransition(async () => {
//       try {
//         await register({ email, password }); // Call the server action
//         // Redirect or display success message if needed
//         alert("Registration successful!");
//       } catch (error) {
//         setErrorMessage(error.message || "Something went wrong.");
//       }
//     });
//   };

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-white px-4">
//       <div className="w-full max-w-sm space-y-6">
//         <h1 className="text-center text-2xl font-semibold text-gray-900">
//           Sign up
//         </h1>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="relative h-fit">
//             <input
//               className="w-full rounded-md border border-gray-300 px-3 pb-1 pt-7 text-sm focus:border-black focus:outline-none"
//               type="email"
//               name="email"
//               required
//             />
//             <label className="absolute left-3 top-2 text-[12px]">EMAIL</label>
//           </div>

//           <div className="relative h-fit">
//             <input
//               className="w-full rounded-md border border-gray-300 px-3 pb-1 pt-7 text-sm focus:border-black focus:outline-none"
//               type="password"
//               name="password"
//               required
//               minLength={8}
//             />
//             <label className="absolute left-3 top-2 text-[12px]">
//               PASSWORD
//             </label>
//           </div>

//           <button
//             disabled={isPending}
//             className="w-full rounded-md bg-black py-2 text-sm font-medium text-white hover:bg-gray-900 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-300"
//           >
//             {isPending ? "Registering..." : "Register"}
//           </button>

//           <p className="text-center text-xs text-gray-600">
//             Have an account?{" "}
//             <Link className="text-blue-400 hover:text-blue-600" href="/signin">
//               Sign in
//             </Link>
//           </p>

//           {errorMessage && (
//             <p className="text-center text-sm text-red-500">{errorMessage}</p>
//           )}
//         </form>
//       </div>
//     </div>
//   );
// }


// -------------------------------------------------------------------------------------------------new code 2
"use client";

import { useState, useTransition } from "react";
import React from "react";
import Link from "next/link";
import { register } from "../actions/auth"; // Import your server-side action here

export default function SignupPage() {
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
  
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
  
    // if (!validateEmail(email)) {
    //    setErrorMessage("Please enter a valid email address.");
    //   return;
    // }
  
    startTransition(async () => {
      try {
        const prevState = undefined; // or use an appropriate value if required
        await register(prevState, formData); // Pass both arguments as required
        // setSuccessMessage("Registration successful! Redirecting...");
        setTimeout(() => {
          window.location.href = "/signin";
        }, 2000);
      } catch (error) {
        // setErrorMessage(
        //   error instanceof Error ? error.message : "Something went wrong. Please try again."
        // );
      }
    });
  };
  

  // const validateEmail = (email) => {
  //   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  //   return emailRegex.test(email);
  // };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-gray-50 to-gray-200 px-4">
      <div className="w-full max-w-md p-6 bg-white shadow-lg rounded-2xl">
        <h1 className="text-center text-3xl font-bold text-gray-800">Create Account</h1>
        <p className="mt-2 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link href="/signin" className="text-blue-500 hover:underline">
            Sign in here
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Email Field */}
          <div className="relative">
            <input
              type="email"
              name="email"
              required
              placeholder=""
              className="peer w-full rounded-lg border border-gray-300 px-4 py-5 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-300 focus:outline-none"
            />
            <label
              className="absolute left-4 top-2.5 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-blue-500"
            >
              Email Address
            </label>
          </div>

          {/* Password Field */}
          <div className="relative">
            <input
              type="password"
              name="password"
              required
              minLength={8}
              placeholder=" "
              className="peer w-full rounded-lg border border-gray-300 px-4 py-5 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-300 focus:outline-none"
            />
            <label
              className="absolute left-4 top-2.5 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-blue-500"
            >
              Password (min. 8 characters)
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isPending}
            className={`w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:bg-blue-300 ${
              isPending ? "cursor-wait" : ""
            }`}
          >
            {isPending ? "Creating Account..." : "Sign Up"}
          </button>

          {/* Error Message */}
          {errorMessage && (
            <p className="text-center text-sm text-red-500">{errorMessage}</p>
          )}

          {/* Success Message */}
          {successMessage && (
            <p className="text-center text-sm text-green-500">{successMessage}</p>
          )}
        </form>

        <p className="mt-4 text-center text-xs text-gray-500">
          By signing up, you agree to our{" "}
          <Link href="/terms" className="text-blue-500 hover:underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-blue-500 hover:underline">
            Privacy Policy
          </Link>.
        </p>
      </div>
    </div>
  );
}
