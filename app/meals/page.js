import Link from "next/link";
import classes from "./page.module.css";
import MealsGrid from "../components/meals/meals-grid";
import { getAllMeals } from "@/lib/meals";
import { Suspense } from "react";

async function Meals() {
    const meals = await getAllMeals();

    return <MealsGrid meals={meals} />;
}

async function MealsPage() {
    return (
        <>
            <header className={classes.header}>
                <h1>
                    Delicious Meals, Created
                    <span className={classes.highlight}> by you</span>
                </h1>
                <p>
                    Choose your favorite recipe & cook it yourself. It is easy &
                    fun.
                </p>
                <p className={classes.cta}>
                    <Link href="/meals/share">Share Your Favorite Recipe</Link>
                </p>
            </header>
            <Suspense
                fallback={<p className={classes.loading}>Fetching meals...</p>}
            >
                <Meals />
            </Suspense>
            <main className={classes.main}></main>
        </>
    );
}

export default MealsPage;
