import { useLoaderData } from "react-router";

const Edit = () => {
    const coffee = useLoaderData()
    const {photo, name, price} = coffee
    console.log(coffee);
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure>
                    <img
                        src={photo}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{name}</h2>
                    <p>{price}</p>
                </div>
            </div>
        </div>
    );
};

export default Edit;