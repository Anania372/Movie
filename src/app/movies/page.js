"use client";

import { notFound } from "next/navigation";
import Footer from "../../components/Footer"; 
import { latestmovies } from "../data/latestmovies"; 
import Image from "next/image";

export default function MovieDetail({ params }) {
  const movieId = parseInt(params.id, 10);
  const movie = latestmovies.find((m) => m.id === movieId);

  if (!movie) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col">
        <main className="flex-1 flex items-center justify-center">
          <h1 className="text-3xl text-red-500">Movie not found</h1>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <main className="p-6 flex-1 max-w-5xl mx-auto">
        <Image
          src={movie.image}
          alt={movie.title}
          width={400}
          height={600}
          className="rounded-lg"
        />
        <h2 className="text-2xl font-bold text-red-500 mt-4">{movie.title}</h2>
        <p className="mt-2">{movie.description}</p>
        <p className="mt-2 text-gray-400">
          <span className="font-semibold text-red-500">Genre:</span> {movie.genre}
        </p>
        <p className="mt-1 text-yellow-400 font-semibold">
          ⭐ {movie.rating}
        </p>
      </main>
      <Footer />
    </div>
  );
}

