import { useEffect, useState } from "react";
import styled from "styled-components";
import { Link } from "react-router";

export type Pokemon = {
    name: string;
    url: string;
};
export type ApiResponse = {
    results: Pokemon[];
};
/*****************스타일링*********************/
const Container=styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
`;
const Box=styled(Link)`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-radius: 15px;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
    padding: 20px 50px;
    transition: 0.5s;
    text-decoration: none;
    color: #7c7b7b;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 22px rgba(0, 0, 0, 0.12);
        color: #000;
    }
`;
const Name=styled.p`
    font-style: oblique;
    font-weight: 300;
    font-size: 18px;
`;
function Home() {
    const [loading, setLoading] = useState<boolean>(true);
    const [list, setList] = useState<Pokemon[]>([]);
    useEffect(() => {
        fetch("https://pokeapi.co/api/v2/pokemon?limit=50")
            .then((res) => res.json())
            .then((data: ApiResponse) => {
                setList(data.results);
                setLoading(false);
            });
    }, []);
    return (
        <div>
            <h1>PoKeMon🦍</h1>
            <div>
                {loading ? (
                    "Loading..."
                ) : (
                    <Container>
                        {list.map((item, index) => {
                            return (
                                <Box to={`/pokemon/${index+1}`} key={index}>
                                    <img
                                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index+1}.png`}
                                        alt={item.name}
                                    />
                                    <Name>{item.name}</Name>
                                </Box>
                            );
                        })}
                    </Container>
                )}
            </div>
        </div>
    );
}

export default Home;
