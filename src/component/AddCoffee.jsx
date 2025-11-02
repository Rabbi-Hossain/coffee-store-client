import Swal from "sweetalert2";

const AddCoffee = () => {

    const handleAddCoffee = e => {
        e.preventDefault()
        const form = e.target;
        const formData = new FormData(form)
        const coffeeData = Object.fromEntries(formData.entries())
        console.log(coffeeData);
        // new coffee add send a server
        fetch('http://localhost:3000/coffees', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(coffeeData)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    console.log(data);
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "New Coffee add Successfully",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })
    }

    return (
        <div className="mt-12">
            <div className="text-center space-y-4">
                <h2 className="font-bold text-xl">Add New Coffee </h2>
                <p>It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here.</p>
            </div>
            <div className="mt-10">
                <form onSubmit={handleAddCoffee}>
                    <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Coffee Name</label>
                            <input type="text" name="name" className="input w-full" placeholder="Your Coffee Name" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Quantity</label>
                            <input type="text" name="quantity" className="input w-full" placeholder="Coffee Quantity" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Price</label>
                            <input type="number" name="price" className="input w-full" placeholder="Price" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Taste</label>
                            <input type="text" name="taste" className="input w-full" placeholder="coffee taste" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Category</label>
                            <input type="text" name="category" className="input w-full" placeholder="Your Coffee category" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Details</label>
                            <input type="text" name="details" className="input w-full" placeholder="Coffee Details" />
                        </fieldset>

                    </div>
                    <div className="mt-6">
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Photo URL</label>
                            <input type="text" name="photo" className="input w-full" placeholder="Photo Url" />
                        </fieldset>
                        <button className="btn btn-block mt-8">Add Coffee</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCoffee;