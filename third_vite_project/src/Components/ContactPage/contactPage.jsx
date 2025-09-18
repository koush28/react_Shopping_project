import { useNavigate } from "react-router";

function ContactUs(){
    const Navigate = useNavigate();
    const Handlelogout=() =>{
        localStorage.removeItem("user");
        Navigate("/");
    }
    return (
        <div>
        <h1>Hii there You contacted us</h1>
        <button onClick={Handlelogout}>Logout</button>
        </div>
    )
}
export default ContactUs