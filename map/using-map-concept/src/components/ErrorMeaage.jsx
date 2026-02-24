

const ErrorMessage=({props})=>{
 return props.item === 0 ? <h1>No fruits are avaliavle.</h1> : null
}
export default ErrorMessage;