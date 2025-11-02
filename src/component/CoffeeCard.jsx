import { Link, Links } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../Context/AuthContex";

const CoffeeCard = ({ coffee, coffees, setCoffees }) => {
   
    const { _id, photo, price, category, name } = coffee;

    const handleDelete = (id) => {
        console.log(id);
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            console.log(result.isConfirmed);
            if (result.isConfirmed) {
                // delete send mongodb 
                fetch(`http://localhost:3000/coffees/${id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                        }
                        const remaining = coffees.filter(cof=>cof._id !==id)
                        setCoffees(remaining)

                        console.log(data);
                    })



            }
        });
    }

    return (
        <div className="border">
            <div className="card card-side bg-base-100 shadow-sm">
                <figure>
                    <img
                        src={photo}
                        alt="Movie" />
                </figure>
                <div className="flex justify-around items-center w-full mt-4">
                    <div>
                        <h2 className="card-title">Name: {name}</h2>
                        <p> price:{price}</p>
                        <p>{category}</p>
                    </div>
                    <div className="card-actions justify-end">
                        <div className="join join-vertical space-y-2">
                            <Link to={`/edit/${_id}`}><button className="btn join-item">edit</button></Link>
                            <Link to={`/update/${_id}`}><button className="btn join-item">Update</button></Link>
                            <button onClick={() => handleDelete(_id)} className="btn join-item">Delete</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoffeeCard;