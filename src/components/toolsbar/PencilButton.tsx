import IconButton from "./IconButton";

export default function PencilButton({
  isActive,
  onClick,
}: {
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <IconButton isActive={isActive} onClick={onClick}>
        
      {/* <svg width="36" height="36" viewBox="0 0 36 36" fill="none"> */}
      {/* <path d="M22.8538 10.1464C22.76 10.0527 22.6329 10 22.5003 10C22.3677 10 22.2406 10.0527 22.1468 10.1464L20.4998 11.7934L24.2068 15.5004L25.8538"
                fill="currentColor"/> */}
      {/* <path
          d="M22.8538 10.1464C22.76 10.0527 22.6329 10 22.5003 10C22.3677 10 22.2406 10.0527 22.1468 10.1464L20.4998 11.7934L24.2068 15.5004L25.8538 13.8534L22.8538 10.1464Z"
          fill="currentColor"
        /> */}

      {/* <path
          d="M2 22L14 10L22 18L10 30L2 30L2 22ZM15.5 8.5L24.5 17.5L29 13L20 4L15.5 8.5ZM1 32L11 32L30 13C31 12 31 11 30 10L26 6C25 5 24 5 23 6L4 25L4 30H1V32Z"
          fill="currentColor"
        /> */}
      {/* </svg> */}

       <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        fill="currentColor"
        viewBox="0 0 16 16"
      >
        <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325" />
      </svg> 
    </IconButton>
  );
}
