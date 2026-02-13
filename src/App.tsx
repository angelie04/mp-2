import {useEffect, useState} from "react";
import type {Random} from "./interfaces/Random.ts";
import Color from "./components/Color.tsx";

export default function App() {

    // useState Hook to store Data.
    const[data, setData] = useState<Random>();

    // useEffect Hook for error handling and re-rendering.
    useEffect(() => {
        async function fetchData(): Promise<void> {
            // fetching the random color api
            const rawData = await fetch("https://x-colors.yurace.pro/api/random");
            const result: Random = await rawData.json();
            setData(result);
        }
        //Can verify in console log is Data is getting retrieved successfully
        fetchData()
            .then(()=> console.log("Fetched Data!"))
            .catch((e: Error) => console.error("Error fetching Data!"+ e));
    },[]);
    return (
        <div>
            <Color data={data} />
        </div>
    )
}