export default function IconButton({
  onClick,
  children,
  isActive,
  disabled,
}: {
  onClick:() => void;
  children:React.ReactNode;
  isActive? : boolean;
  disabled? : boolean;
}) {
    return(<button className={`flex items-center justify-center min-h-[28px] min-w-[28px] rounded-md text-gray-500 hover:enabled:text-gray-700 focus:enabled:text-gray-700 active:enabled:text-gray-900 disabled::cursor-default disabled:opacity-60 ${isActive ? "bg-gray-100 text-blue-700 hover:enabled:text-blue-700 focus:enabled:text-blue-700 active:enabled:text-blue-700" : ""}`} 
    onClick={onClick} disabled={disabled}>{children}</button>)
}



// import React from 'react';
// import clsx from 'clsx';

// export default function IconButton({
//   onClick,
//   children,
//   isActive = false,
//   disabled = false,
// }: {
//   onClick: () => void;
//   children: React.ReactNode;
//   isActive?: boolean;
//   disabled?: boolean;
// }) {
//   return (
//     <button
//       className={clsx(
//         "flex items-center justify-center min-h-[28px] min-w-[28px] rounded-md",
//         "text-gray-500 hover:enabled:text-gray-700 focus:enabled:text-gray-700 active:enabled:text-gray-900",
//         "disabled:cursor-default disabled:opacity-60",
//         {
//           "bg-gray-100 text-blue-700 hover:enabled:text-blue-700 focus:enabled:text-blue-700 active:enabled:text-blue-700": isActive,
//           "cursor-pointer": !isActive && !disabled, // Default pointer cursor when not active
//           "cursor-crosshair": isActive && !disabled, // Crosshair cursor when active
//         }
//       )}
//       onClick={onClick}
//       disabled={disabled}
//     >
//       {children}
//     </button>
//   );
// }
