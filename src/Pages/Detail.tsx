import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import styled from "styled-components";

type PokemonItem = {
    name: string;
    height: number;
    weight: number;
    sprites: {
        front_shiny: string;
    };
};

type ApiResponse = PokemonItem;

/***************스타일링******************/
const Title=styled.h1`
    font-style: oblique;
`;
const Container=styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: 20px;
    box-shadow: 0 10px 22px rgba(0, 0, 0, 0.12);
    width: 40%;
    height: 400px;
    margin: 20px 0 40px 30px;
    
`;
const Img=styled.img`
    justify-content: center;
    width: 150px;
`;
const Animal=styled.h3`
    font-size: 25px;
    margin-bottom: 20px;
`;
const Description=styled.p`
    font-size: 13px;
    display: flex;
    gap: 5px;
`;
const Back=styled(Link)`
    font-weight: 300;
    color: white;
    text-decoration: none;
    background-color: #010169;
    padding: 10px 15px;
    margin: 20px;
    border-radius: 10px;

    &:hover {
       background-color: blue;
    }
`;


function Detail() {
    const [loading, setLoading] = useState(true);
    const [animals, setAnimals] = useState<PokemonItem | null>(null);
    const { id } = useParams();

    useEffect(() => {
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
            .then((res) => res.json())
            .then((data: ApiResponse) => {
                setAnimals(data);
                setLoading(false);
            });
    }, []);
    if (!animals) {
        return <div>Not Found</div>;
    }
    if (loading) {
        return "Loading..";
    }
    return (
        <div>
            <Title>PoKeMon DeTail</Title>
            <Container>
                <Img src={animals.sprites.front_shiny} alt={animals.name} />
                <Animal>{animals.name}</Animal>
                <Description>
                    <div> Height : </div>
                    <div>{animals.height}</div>
                </Description>
                <Description>
                    <div>Weight : </div>
                    <div>{animals.weight}</div>
                </Description>
            </Container>

            <Back to={"/"}>&larr; BACK</Back>
        </div>
    );
}

export default Detail;
