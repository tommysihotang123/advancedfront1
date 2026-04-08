import React, { createContext, useState, useEffect } from "react";
import { movieApi } from "../services/api/movieApi";

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mengambil data dari API saat provider dimuat pertama kali
  useEffect(() => {
    const fetchMovies = async () => {
      setIsLoading(true);
      try {
        const response = await movieApi.getAll();
        
        let fetchedMovies = [];
        // Jika response kembalian berbentuk array langsung
        if (Array.isArray(response)) {
          fetchedMovies = response;
        } 
        // Jika kembalian API bersarang di dalam property 'data'
        else if (response && response.data) {
          fetchedMovies = response.data;
        }

        setMovies(fetchedMovies);
      } catch (error) {
        console.error("Gagal terhubung ke API:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // CREATE
  const addMovie = async (newMovie) => {
    try {
      const response = await movieApi.add(newMovie);
      const createdMovie = response;
      setMovies((prevMovies) => [createdMovie, ...prevMovies]);
    } catch (error) {
      console.error("Gagal menambah movie ke API:", error);
    }
  };

  // UPDATE
  const updateMovie = async (id, updatedMovieStr) => {
    try {
      const response = await movieApi.update(id, updatedMovieStr);
      const updatedMovie = response;
      setMovies((prevMovies) =>
        prevMovies.map((movie) =>
          movie.id === id ? { ...movie, ...updatedMovie } : movie
        )
      );
    } catch (error) {
      console.error("Gagal update movie di API:", error);
    }
  };

  // DELETE
  const deleteMovie = async (id) => {
    try {
      await movieApi.remove(id);
      setMovies((prevMovies) => prevMovies.filter((movie) => movie.id !== id));
    } catch (error) {
      console.error("Gagal menghapus movie dari API:", error);
    }
  };

  return (
    <MovieContext.Provider
      value={{ movies, addMovie, updateMovie, deleteMovie, isLoading }}
    >
      {children}
    </MovieContext.Provider>
  );
};
