import Child from "./Child";

function App1() {
    
    const user = {
        name: "john",
        age: 38,
        phone: 123456789,
        email: "john@example.com"
    };
    return (
        <div>
            {/* <div>App1</div> */}
            <Child {...user}/>
        </div>
    )
        
}

export default App1;