import { useEffect, useState } from "react"
import { useNavigate } from "react-router";
import users from "../../UserDb/UserDb";

function LoginPage() {
  const [userinput, setuserinput] = useState([
    {
      email: "",
      password: ""
    }
  ]);

  const navigate = useNavigate()

  useEffect(() => {
    const loggedInUser = localStorage.getItem("user");
    if (loggedInUser) {
      navigate("/shop-it");
    }
  }, []);

  const handleClick = () => {
    if (userinput.email === "") {
      alert("Enter valid Email");
      return;
    }
    if (userinput.password === "") {
      alert("Enter some passowrd");
      return;
    }
    for (let user of users) {
      if (user.email === userinput.email && user.password === userinput.password) {
        localStorage.setItem("user", userinput.email)
        navigate("/shop-it");
        return;
      }
      else {
        alert("Invalid Credentials");
        setuserinput({ email: "", password: "" });
        return;
      }
    }

  }
  return (
    <div>
      <input placeholder="Email" onChange={event => { setuserinput({ ...userinput, email: event.target.value }) }} value={userinput.email} />
      <input placeholder="Password" onChange={event => { setuserinput({ ...userinput, password: event.target.value }) }} value={userinput.password} />
      <button onClick={handleClick}>Click</button>
    </div>
  )
}

export default LoginPage