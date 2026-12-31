import { useState } from "react"

export default function ChoseSongs({ musicdata }) {
    const [src, setSrc] = useState('');

    return (
        <>
            <select value={src} onChange={(e) => setSrc(e.target.value)}>
                <option value="" disabled>Choose song</option>
                {musicdata.map((element) => (
                    <option key={element.id} value={element.src}>{element.name}</option>
                ))}
            </select>
            {
                src && <audio autoPlay>
                    <source src={src} />
                </audio>
            }
        </>
    )
};
