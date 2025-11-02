import { useLoaderData } from "react-router";
import Swal from "sweetalert2";

const Update = () => {

    const coffee = useLoaderData()
    console.log(coffee);

    const handleUpdateCoffee = (e) => {
        e.preventDefault()
        const form = e.target;
        const formData = new FormData(form)
        const updateData = Object.fromEntries(formData.entries())
        console.log(updateData);
        // send update data mongodb 
        fetch(`http://localhost:3000/coffees/${coffee._id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updateData)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.modifiedCount) {
                    Swal.fire({
                        title: "Coffee Update Successfully",
                        icon: "success",
                        draggable: true,
                        timer: 1500
                    });
                }
            })


    }

    return (
        <div>
            <div className="mt-10">
                <form onSubmit={handleUpdateCoffee}>
                    <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Coffee Name</label>
                            <input type="text" defaultValue={coffee.name} name="name" className="input w-full" placeholder="Your Coffee Name" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Quantity</label>
                            <input type="text" defaultValue={coffee.quantity} name="quantity" className="input w-full" placeholder="Coffee Quantity" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Price</label>
                            <input type="number" defaultValue={coffee.price} name="price" className="input w-full" placeholder="Price" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Taste</label>
                            <input type="text" defaultValue={coffee.taste} name="taste" className="input w-full" placeholder="coffee taste" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Category</label>
                            <input type="text" name="category" defaultValue={coffee.category} className="input w-full" placeholder="Your Coffee category" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Details</label>
                            <input type="text" defaultValue={coffee.details} name="details" className="input w-full" placeholder="Coffee Details" />
                        </fieldset>

                    </div>
                    <div className="mt-6">
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Photo URL</label>
                            <input type="text" defaultValue={coffee.photo} name="photo" className="input w-full" placeholder="Photo Url" />
                        </fieldset>
                        <button className="btn btn-block mt-8">Update Coffee</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Update;