'use client';

import { useRouter } from "next/navigation";

const Bien = () => {
    const router = useRouter();

    const redirectToCreationPage = () => {
        router.push("/bien/creation");
    };

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                flex: 1,
                padding: "20px",
            }}
        >
            <h1
                style={{
                    marginBottom: "20px",
                    fontSize: "2rem",
                    color: "#333",
                }}
            >
                Gestion des Biens
            </h1>
            <button
                onClick={redirectToCreationPage}
                style={{
                    padding: "15px 30px",
                    fontSize: "16px",
                    fontWeight: "bold",
                    backgroundColor: "#0070f3",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    transition: "background-color 0.3s",
                }}
                onMouseOver={(e) => {
                    (e.target as HTMLButtonElement).style.backgroundColor = "#005bb5";
                }}
                onMouseOut={(e) => {
                    (e.target as HTMLButtonElement).style.backgroundColor = "#0070f3";
                }}
            >
                Créer un Bien
            </button>
        </div>
    );
};

export default Bien;
