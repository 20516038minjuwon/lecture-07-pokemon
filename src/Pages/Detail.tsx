import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

type PokemonItem={
    name: string,
    height:number,
    weight:number,
    sprites:{
        front_shiny:string
    }
}

type ApiResponse=PokemonItem;

function Detail() {
    const [loading, setLoading] = useState(true);
    const [animals, setAnimals] = useState<PokemonItem | null>(null);
    const { id } = useParams();

    useEffect(() => {
        fetch(
            `https://pokeapi.co/api/v2/pokemon/${id}`
        )
            .then((res) => res.json())
            .then((data: ApiResponse) => {
                setAnimals(data);
                setLoading(false);
            });
    }, []);
    if(!animals){
        return <div>Not Found</div>
    }
    if(loading){
        return "Loading.."
    }
    return (
        <div>
            <img src={animals.sprites.front_shiny} alt={animals.name} />
            <h3>{animals.name}</h3>
            <p>{animals.height}</p>
            <p>{animals.weight}</p>

            <Link to={"/"}>&larr; BACK</Link>
        </div>


    );
}

export default Detail;
