import styled from "styled-components";
import type {Random} from "../interfaces/Random.ts";

const ColorWrapper = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
`;
// Styling for color card on UI. Wanted a square with round edges
const ColorCard = styled.div<{ hex: string }>`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 3%;
    width: 40%;
    border-radius: 10px;
    background-color: ${(props) => props.hex};
    color: White;
    font: bold calc(10px + 1vw) Arial, sans-serif;
    text-align: center;
`;


export default function Color(props : { data?:Random } ){
    if (!props.data){
        return <p> Loading...</p>
    }
    return (
        <ColorWrapper>
            <ColorCard hex={props.data.hex}>
                <h1>Random Color</h1>
                <p><strong>HEX:</strong> {props.data.hex}</p>
                <p><strong>RGB:</strong> {props.data.rgb}</p>
                <p><strong>HSL:</strong> {props.data.hsl}</p>
            </ColorCard>
        </ColorWrapper>
    );
}