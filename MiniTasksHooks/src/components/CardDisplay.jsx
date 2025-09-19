import { useEffect, useState } from "react";

const CardDisplay = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch("https://randomuser.me/api/");
        const data = await response.json();
        setUser(data.results[0]);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching user:", error);
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-medium text-gray-500 dark:text-gray-300">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center mt-10">
      <div className="w-80 rounded-2xl shadow-xl bg-white dark:bg-gray-900 p-6 text-center transition">
        <img
          src={user.picture.large}
          alt="User"
          className="w-24 h-24 mx-auto rounded-full shadow border-4 border-gray-200 dark:border-gray-700"
        />
        <h2 className="text-xl font-bold mt-4 text-gray-800 dark:text-gray-100">
          {`${user.name.first} ${user.name.last}`}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{user.email}</p>
        <p className="text-gray-600 dark:text-gray-400 text-sm">{user.location.country}</p>
      </div>
    </div>
  );
};

export default CardDisplay;
