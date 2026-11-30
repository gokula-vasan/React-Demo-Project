const Child = (props) => {
  return (
      <div>
          <h1>Child Component</h1>
          <p>Name: {props.name}</p>
          <p>Age: {props.age}</p>
          <p>Phone: {props.phone}</p>
          <p>Email: {props.email}</p>
          
    </div>
  )
}
export default Child