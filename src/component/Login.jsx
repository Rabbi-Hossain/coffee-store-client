import { use } from "react";
import { AuthContext } from "../Context/AuthContex";

const Login = () => {

    const {loginUser}= use(AuthContext)

    const handleLogIn =(e)=>{
         e.preventDefault()
         const form = e.target;
         const email = form.email.value;
         const password = form.password.value;
         console.log(email, password);
         loginUser(email, password)
         .then(result=>{
            console.log(result.user);
            const lastUpdate = result.user?.metadata?.lastSignInTime;

            
            // send last login update login time
            fetch('http://localhost:3000/users',{
                method:'PATCH',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({email, lastUpdate})
            })
            .then(res=>res.json())
            .then(data=>{
                console.log(data);
            })
           
         })
         .catch(error=>{
            console.log(error.message);
         })

    }
    return (
        <div>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className="text-5xl font-bold">Login </h1>
                    <form onSubmit={handleLogIn} className="fieldset">
                        <label className="label">Email</label>
                        <input type="email" name="email" className="input" placeholder="Email" />
                        <label className="label">Password</label>
                        <input type="password" name="password" className="input" placeholder="Password" />
                        <button className="btn btn-neutral mt-4">Login</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;