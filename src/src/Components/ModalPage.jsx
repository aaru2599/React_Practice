export const ModalPage = ({ handleClose }) => {
  return (
    <div
      style={{
        backgroundColor: "rgba(0,0,0,0.5)",
        position: "fixed",
        top: "0",
        left: "0",
        right: "0",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        
      }}
      onClick={handleClose}
    >
      <div
        style={{
        //   border: "1px solid black",
        borderRadius:"10px",
          height: "200px",
          width: "200px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          padding: "50px",
          backgroundColor:"white",
          justifyContent: "space-between",
        }}
        onClick={(e)=>e.stopPropagation()}
      >
        <h2>Modal Header</h2>
        <div>This is modal body</div>
        <button onClick={handleClose} style={{height:"30px"}}>Close</button>
      </div>
    </div>
  );
};
