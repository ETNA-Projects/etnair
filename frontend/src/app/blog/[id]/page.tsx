interface BlogPostProps {
    params: { id: string };
}

export default function BlogPost({ params }: BlogPostProps) {
    const { id } = params;

    return (
        <div style={{ padding: '20px' }}>
            <h1>Article ID : {id}</h1>
            <p>Ceci est le contenu de l'article avec l'ID {id}.</p>
        </div>
    );
}
