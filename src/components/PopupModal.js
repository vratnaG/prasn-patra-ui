import React from 'react'
import "../styles/modal.css"

function PopupModal({show, children}) {
  const showHideClassName = show ? 'modal display-block' : 'modal display-none';
    return (
      <div className={showHideClassName}>
        <div className='modal-main'>
          {children}
          <button
          >
            Close
          </button>
        </div>
      </div>
    );
}

export default PopupModal


// import React from 'react'
// import "../styles/modal.css"

// // function Modal({children}) {
// //     return (
// //         <div>
// //             {children}
// //         </div>
// //     )
// // }

// // export default Modal


//  function PopupModal({show, children}){
//     const showHideClassName = show ? 'modal display-block' : 'modal display-none';
  
//     return (
//       <div className={showHideClassName}>
//         <div className='modal-main'>
//           {children}
//           <button
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     );
//   };

//   export default(PopupModal)