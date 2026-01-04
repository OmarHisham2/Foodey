"use client";

function ErrorPage({ error }) {
    return (
        <>
            <main className="error">
                <h1>An Error occured!</h1>
                <p>Failed to create meal</p>
            </main>
        </>
    );
}

export default ErrorPage;
