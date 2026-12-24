import { useState } from "react";
function App() {
    const [display, setDisplay] = useState("0");
    const [firstNumber, setFirstNumber] = useState(null);
    const [operator, setOperator] = useState(null);
    const [secondNumber, setSecondNumber] = useState(null);
    return (
        <div className="fullbox">
            <h1> My Calculator</h1>
            <p>Welcome to my calculator project!</p>
       
            <div className="showbox">
                {display}

            </div> 


            <div  className="nofullbox">
            
            <div className="nobox">  
                <button onClick={()=>{ 
                       if (operator !== null) {
                       setSecondNumber(Number(display + (display === "0" ? "7" : "7")));}
                       setDisplay(display === "0" ? "7" : display +"7")}}>7</button>
                <button onClick={()=>setDisplay(display === "0" ? "8" : display +"8")}>8</button>
                <button onClick={()=>setDisplay( display === "0" ? "9" : display +"9")}>9</button>
                <button onClick={()=>{
                                        setFirstNumber(Number(display));
                                        setOperator("/");
                                        setDisplay("0");
                                    }}>/</button>
            </div>

           

           <div className="nobox">  
                <button onClick={()=>setDisplay(display === "0" ? "4"  : display +"4")}>4</button>
                <button onClick={()=>setDisplay(display === "0" ? "5"  :display +"5")}>5</button>
                <button onClick={()=>setDisplay( display === "0" ? "6" :display +"6")}>6</button>
                <button onClick={()=>{
                                        setFirstNumber(Number(display));
                                        setOperator("*");
                                        setDisplay("0");
                                    }}>*</button>
            </div>

          
          
           <div className="nobox">  
                <button onClick={()=>setDisplay(display === "0" ? "1" :display +"1")}>1</button>
                <button onClick={()=>setDisplay(display === "0" ? "2" :display +"2")}>2</button>
                <button onClick={()=>setDisplay(display === "0" ? "3" :display +"3")}>3</button>
                <button onClick={()=>{
                                        setFirstNumber(Number(display));
                                        setOperator("-");
                                        setDisplay("0");
                                    }}>-</button>
            </div>

           
            
            <div className="nobox">
              <button onClick={()=>setDisplay(display === "0" ? "0" : display +"0")}>0</button>
              <button onClick={()=>{
                                        if (!display.includes(".")) {
                                            setDisplay(display === "0" ? "0." : display + ".");
                                        }
                                        }}>.</button>
              <button onClick={()=>setDisplay(display === "0" ? "=" :display +"=")}>=</button>
              <button  onClick={()=>{
                                        setFirstNumber(Number(display));
                                        setOperator("+");
                                        setDisplay("0");
                                    }}> +</button>

            </div>

            </div>
       
        </div>

        
    );
}

export default App;
