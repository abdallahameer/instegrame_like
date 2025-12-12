import supabase from "../config/supabaseClient";

const fetchPeople = async () => {
  const { data, error } = await supabase.from("friends_stories").select("*");

  if (error) {
    console.log(error);
  }

  return data;
};

export { fetchPeople };
