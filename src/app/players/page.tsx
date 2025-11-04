"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/src/config/axiosInstance";
import { API } from "@/src/constant/API_PATH";
import { toast } from "react-hot-toast";

type Player = {
  ID: string;
  Name: string;
  Country: string;
  Role: string;
  Age: number;
  Club: string;
};

export default function PlayersPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch all players
  const fetchPlayers = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get<Player[]>(API.PLAYERS);
      console.log("Fetched players:", res.data);
      setPlayers(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch players");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Players List</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg shadow">
            <thead className="bg-blue-300">
              <tr>
                <th className="py-2 px-4 border-b">ID</th>
                <th className="py-2 px-4 border-b">Name</th>
                <th className="py-2 px-4 border-b">Country</th>
                <th className="py-2 px-4 border-b">Role</th>
                <th className="py-2 px-4 border-b">Age</th>
                <th className="py-2 px-4 border-b">Club</th>
              </tr>
            </thead>
            <tbody>
              {players.map((player) => (
                <tr key={player.ID} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border-b bg-gray-300">
                    {player.ID}
                  </td>
                  <td className="py-2 px-4 border-b bg-green-300">
                    {player.Name}
                  </td>
                  <td className="py-2 px-4 border-b bg-pink-300">
                    {player.Country}
                  </td>
                  <td className="py-2 px-4 border-b bg-cyan-300">
                    {player.Role}
                  </td>
                  <td className="py-2 px-4 border-b bg-purple-300">
                    {player.Age}
                  </td>
                  <td className="py-2 px-4 border-b bg-violet-300">
                    {player.Club}
                  </td>
                </tr>
              ))}
              {players.length === 0 && (
                <tr>
                  <td className="py-4 px-4 text-center" colSpan={6}>
                    No players found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
