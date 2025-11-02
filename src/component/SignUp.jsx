import { use } from "react";
import { AuthContext } from "../Context/AuthContex";
import Swal from "sweetalert2";

const SignUp = () => {

    const { createUser } = use(AuthContext)
    console.log(createUser);
    const handleSignUp = e => {
        e.preventDefault()
        const form = e.target;
        const formData = new FormData(form)
        const userData = Object.fromEntries(formData.entries())
        console.log(userData);
        const { email, password, ...rest } = userData

        // const userInfo = {name, email, password, ... rest}
        // firebase user Create 
        createUser(email, password)
            .then(result => {
                const userInfo = {
                    lastSignInTime: result.user?.metadata?.lastSignInTime,
                    email,
                    ...rest
                }
                console.log(result.user);
                // send a user data post server to database 
                fetch('http://localhost:3000/users', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(userInfo)
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.insertedId) {
                            Swal.fire({
                                title: "New User Create Successfully",
                                icon: "success",
                                draggable: true
                            });
                            console.log(data);
                        }
                    })


            })
            .catch(error => {
                console.log(error.message);
            })

    }

    return (
        <div>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className="text-5xl font-bold">SingUp now!</h1>
                    <form onSubmit={handleSignUp} className="fieldset">
                        <label className="label">Name</label>
                        <input type="text" name="name" className="input" placeholder="Your Name" />
                        <label className="label">Phone</label>
                        <input type="text" name="phone" className="input" placeholder="Your Phone Number" />
                        <label className="label">Photo Url</label>
                        <input type="text" name="photo" className="input" placeholder="Photo Url" />
                        <label className="label">Email</label>
                        <input type="email" name="email" className="input" placeholder="Email" />
                        <label className="label">Password</label>
                        <input type="password" name="password" className="input" placeholder="Password" />
                        <button className="btn btn-neutral mt-4">SignUp</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SignUp;